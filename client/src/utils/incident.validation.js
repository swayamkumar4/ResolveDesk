import {
  DEFAULT_INCIDENT_FORM_VALUES,
  INCIDENT_CATEGORIES,
  INCIDENT_PRIORITIES,
  INCIDENT_STATUSES,
} from "../constants/incident.constants.js";

export const validateIncident = (values, { includeStatus = false } = {}) => {
  const errors = {};
  const title = typeof values.title === "string" ? values.title.trim() : "";
  const description =
    typeof values.description === "string" ? values.description.trim() : "";

  if (!title) {
    errors.title = "Incident title is required.";
  } else if (title.length < 5 || title.length > 100) {
    errors.title = "Title must be between 5 and 100 characters.";
  }

  if (!description) {
    errors.description = "Description is required.";
  } else if (description.length < 10 || description.length > 1000) {
    errors.description = "Description must be between 10 and 1000 characters.";
  }

  if (!INCIDENT_CATEGORIES.includes(values.category)) {
    errors.category = "Select a valid incident category.";
  }

  if (!INCIDENT_PRIORITIES.includes(values.priority)) {
    errors.priority = "Select a valid priority.";
  }

  if (includeStatus && !INCIDENT_STATUSES.includes(values.status)) {
    errors.status = "Select a valid status.";
  }

  return errors;
};

export const createIncidentPayload = (values) => ({
  title: values.title.trim(),
  description: values.description.trim(),
  category: values.category,
  priority: values.priority,
});

export const updateIncidentPayload = (values) => ({
  ...createIncidentPayload(values),
  status: values.status,
});

export const getDefaultIncidentFormValues = () => ({
  ...DEFAULT_INCIDENT_FORM_VALUES,
});
