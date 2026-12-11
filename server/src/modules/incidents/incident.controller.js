import {
  createIncident as createIncidentService,
  getIncidents as getIncidentsService,
  getIncidentById as getIncidentByIdService,
  updateIncident as updateIncidentService,
  deleteIncident as deleteIncidentService,
} from "./incident.service.js";

export const createIncident = async (req, res, next) => {
  try {
    const incident = await createIncidentService(req.body);
    return res.status(201).json({
      success: true,
      message: "Incident created successfully",
      data: incident,
    });
  } catch (error) {
    return next(error);
  }
};

export const getIncidents = async (req, res, next) => {
  try {
    const result = await getIncidentsService(req.query);
    return res.status(200).json({
      success: true,
      message: "Incidents retrieved successfully",
      data: result.incidents,
      pagination: result.pagination,
    });
  } catch (error) {
    return next(error);
  }
};

export const getIncidentById = async (req, res, next) => {
  try {
    const incident = await getIncidentByIdService(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Incident retrieved successfully",
      data: incident,
    });
  } catch (error) {
    return next(error);
  }
};

export const updateIncident = async (req, res, next) => {
  try {
    const incident = await updateIncidentService(req.params.id, req.body);
    return res.status(200).json({
      success: true,
      message: "Incident updated successfully",
      data: incident,
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteIncident = async (req, res, next) => {
  try {
    const incident = await deleteIncidentService(req.params.id);
    return res.status(200).json({
      success: true,
      message: "Incident deleted successfully",
      data: incident,
    });
  } catch (error) {
    return next(error);
  }
};
