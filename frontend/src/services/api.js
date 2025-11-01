import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const analyzeProject = async (projectPath) => {
  const response = await api.post('/project/analyze', {
    project_path: projectPath,
  });
  return response.data;
};

export const validateRefactor = async (fromVersion, toVersion) => {
  const response = await api.post('/refactor/validate', {
    from_version: fromVersion,
    to_version: toVersion,
  });
  return response.data;
};

export const startRefactor = async (projectPath, fromVersion, toVersion, outputPath, apiKey, mode = 'copy') => {
  const response = await api.post('/refactor/start', {
    project_path: projectPath,
    from_version: fromVersion,
    to_version: toVersion,
    output_path: outputPath,
    api_key: apiKey,
    mode: mode,
  });
  return response.data;
};

export const getRefactorStatus = async (refactorId) => {
  const response = await api.get(`/refactor/status/${refactorId}`);
  return response.data;
};

export const getSupportedVersions = async () => {
  const response = await api.get('/versions');
  return response.data;
};

export const checkHealth = async () => {
  const response = await api.get('/health');
  return response.data;
};

export const pauseRefactor = async (refactorId) => {
  const response = await api.post(`/refactor/pause/${refactorId}`);
  return response.data;
};

export const resumeRefactor = async (refactorId) => {
  const response = await api.post(`/refactor/resume/${refactorId}`);
  return response.data;
};

export const cancelRefactor = async (refactorId) => {
  const response = await api.post(`/refactor/cancel/${refactorId}`);
  return response.data;
};

export const getFileContent = async (refactorId, filePath) => {
  const response = await api.post(`/refactor/file-content/${refactorId}`, {
    file_path: filePath
  });
  return response.data;
};

export default api;

