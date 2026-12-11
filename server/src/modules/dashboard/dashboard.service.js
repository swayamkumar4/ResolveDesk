import Incident from "../incidents/incident.model.js";

const STATUSES = ["Open", "In Progress", "Resolved"];
const PRIORITIES = ["Low", "Medium", "High", "Critical"];
const CATEGORIES = ["Hardware", "Software", "Network", "Server", "Database", "Other"];

const createCountMap = (values) =>
  Object.fromEntries(values.map((value) => [value, 0]));

const toCountMap = (values, aggregationResults) => {
  const counts = createCountMap(values);
  for (const result of aggregationResults) {
    if (Object.hasOwn(counts, result._id)) {
      counts[result._id] = result.count;
    }
  }
  return counts;
};

export const getDashboardStats = async () => {
  const [totalIncidents, statusCounts, priorityCounts, categoryCounts, recentIncidents] =
    await Promise.all([
      Incident.countDocuments(),
      Incident.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
      Incident.aggregate([
        { $group: { _id: "$priority", count: { $sum: 1 } } },
      ]),
      Incident.aggregate([
        { $group: { _id: "$category", count: { $sum: 1 } } },
      ]),
      Incident.find().sort({ createdAt: -1 }).limit(5),
    ]);

  const incidentsByStatus = toCountMap(STATUSES, statusCounts);
  const incidentsByPriority = toCountMap(PRIORITIES, priorityCounts);
  const incidentsByCategory = toCountMap(CATEGORIES, categoryCounts);

  return {
    totalIncidents,
    openIncidents: incidentsByStatus.Open,
    inProgressIncidents: incidentsByStatus["In Progress"],
    resolvedIncidents: incidentsByStatus.Resolved,
    incidentsByPriority,
    incidentsByCategory,
    recentIncidents,
  };
};
