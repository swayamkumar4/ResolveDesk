import api from "./api.js";

export const createIncident = async (incidentData) => {
  const response = await api.post("/incidents", incidentData);
  return response.data;
};

export const getIncidents = async (params = {}) => {
  const response = await api.get("/incidents", { params });
  return response.data;
};

export const getIncidentById = async (id) => {
  const response = await api.get(`/incidents/${id}`);
  return response.data;
};

export const updateIncident = async (id, incidentData) => {
  const response = await api.patch(`/incidents/${id}`, incidentData);
  return response.data;
};

export const deleteIncident = async (id) => {
  const response = await api.delete(`/incidents/${id}`);
  return response.data;
};
