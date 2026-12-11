import mongoose from "mongoose";
import Incident from "./incident.model.js";

const allowedUpdateFields = ["title", "description", "category", "priority", "status"];
const allowedSortFields = ["createdAt", "updatedAt", "title", "priority", "status", "category"];
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

const createHttpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const validateIncidentId = (id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    throw createHttpError(400, "Invalid incident ID");
  }
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const parsePositiveInteger = (value, fallback) => {
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
};

export const createIncident = async (incidentData = {}) => {
  if (!incidentData || typeof incidentData !== "object" || Array.isArray(incidentData)) {
    throw createHttpError(400, "Incident data must be an object");
  }

  const safeIncidentData = {};
  for (const field of allowedUpdateFields) {
    if (Object.hasOwn(incidentData, field)) {
      safeIncidentData[field] = incidentData[field];
    }
  }

  const incident = await Incident.create(safeIncidentData);
  return incident;
};

export const getIncidents = async (options = {}) => {
  const {
    search,
    status,
    priority,
    category,
    sortBy = "createdAt",
    sortOrder = "desc",
  } = options;

  const limit = Math.min(parsePositiveInteger(options.limit, DEFAULT_LIMIT), MAX_LIMIT);
  const maxPage = Math.floor(Number.MAX_SAFE_INTEGER / limit) + 1;
  const page = Math.min(parsePositiveInteger(options.page, DEFAULT_PAGE), maxPage);

  const filter = {};
  const enumFilters = { status, priority, category };
  for (const [field, value] of Object.entries(enumFilters)) {
    if (value !== undefined) {
      const allowedValues = Incident.schema.path(field).enumValues;
      if (typeof value !== "string" || !allowedValues.includes(value)) {
        throw createHttpError(400, `Invalid ${field} filter`);
      }
      filter[field] = value;
    }
  }

  if (typeof search === "string" && search.trim()) {
    const safeSearch = escapeRegex(search.trim());
    filter.$or = [
      { title: { $regex: safeSearch, $options: "i" } },
      { description: { $regex: safeSearch, $options: "i" } },
    ];
  }

  const sortField = allowedSortFields.includes(sortBy) ? sortBy : "createdAt";
  const sortDirection = sortOrder === "asc" ? 1 : -1;
  const sort = { [sortField]: sortDirection };
  const skip = (page - 1) * limit;

  const [incidents, total] = await Promise.all([
    Incident.find(filter).sort(sort).skip(skip).limit(limit),
    Incident.countDocuments(filter),
  ]);

  return {
    incidents,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

export const getIncidentById = async (id) => {
  validateIncidentId(id);

  const incident = await Incident.findById(id);
  if (!incident) {
    throw createHttpError(404, "Incident not found");
  }

  return incident;
};

export const updateIncident = async (id, updates = {}) => {
  validateIncidentId(id);

  if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
    throw createHttpError(400, "Incident updates must be an object");
  }

  const safeUpdates = {};
  for (const field of allowedUpdateFields) {
    if (Object.hasOwn(updates, field)) {
      safeUpdates[field] = updates[field];
    }
  }

  if (Object.keys(safeUpdates).length === 0) {
    throw createHttpError(400, "At least one valid incident field must be provided");
  }

  const incident = await Incident.findByIdAndUpdate(id, safeUpdates, {
    new: true,
    runValidators: true,
  });

  if (!incident) {
    throw createHttpError(404, "Incident not found");
  }

  return incident;
};

export const deleteIncident = async (id) => {
  validateIncidentId(id);

  const incident = await Incident.findByIdAndDelete(id);
  if (!incident) {
    throw createHttpError(404, "Incident not found");
  }

  return incident;
};
