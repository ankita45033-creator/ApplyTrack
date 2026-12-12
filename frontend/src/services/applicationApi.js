
import axios from "axios";

// Connect to the Express backend
const API = axios.create({
  baseURL: "http://localhost:5000/api/applications",
});

// Get all applications
export const getApplications = async () => {
  const response = await API.get("/");
  return response.data;
};

// Get one application
export const getApplicationById = async (id) => {
  const response = await API.get(`/${id}`);
  return response.data;
};

// Add a new application
export const addApplication = async (applicationData) => {
  const response = await API.post("/", applicationData);
  return response.data;
};

// Update an application
export const updateApplication = async (id, applicationData) => {
  const response = await API.patch(`/${id}`, applicationData);
  return response.data;
};

// Delete an application
export const deleteApplication = async (id) => {
  const response = await API.delete(`/${id}`);
  return response.data;
};
