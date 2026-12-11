export const INCIDENT_CATEGORIES = [
  "Hardware",
  "Software",
  "Network",
  "Server",
  "Database",
  "Other",
];

export const INCIDENT_PRIORITIES = ["Low", "Medium", "High", "Critical"];

export const INCIDENT_STATUSES = ["Open", "In Progress", "Resolved"];

export const DEFAULT_INCIDENT_FORM_VALUES = {
  title: "",
  description: "",
  category: "",
  priority: "Medium",
};
