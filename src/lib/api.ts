import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const API_ADVANCED_URL = process.env.NEXT_PUBLIC_API_ADVANCED_URL || "http://localhost:8001";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const advancedApi = axios.create({
  baseURL: API_ADVANCED_URL,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  return api.post("/api/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const sendChatMessage = async (
  message: string,
  data: unknown,
  history: unknown[]
) => {
  return api.post("/api/chat", {
    message,
    data,
    history: history.slice(-10),
  });
};

export const powerQueryOptimize = async (queryDefinition: unknown) => {
  return advancedApi.post("/api/advanced/power-query/optimize", {
    query_definition: queryDefinition,
  });
};

export const powerQueryCreate = async (
  dataSource: unknown,
  transformations: unknown[]
) => {
  return advancedApi.post("/api/advanced/power-query/create", {
    data_source: dataSource,
    transformations,
  });
};

export const createChart = async (
  data: unknown,
  chartType: string,
  config: unknown
) => {
  return advancedApi.post("/api/advanced/charts/create", {
    data,
    chart_type: chartType,
    chart_config: config,
  });
};

export const createDAXMeasure = async (measureConfig: unknown) => {
  return advancedApi.post("/api/advanced/dax/measure", {
    measure_config: measureConfig,
  });
};

export const generateVBA = async (
  taskDescription: string,
  context: unknown
) => {
  return advancedApi.post("/api/advanced/vba/generate", {
    task_description: taskDescription,
    context,
  });
};

export const runCompleteAutomation = async (data: unknown) => {
  return advancedApi.post("/api/advanced/excel/complete-automation", {
    data,
    options: {
      include_power_query: true,
      include_charts: true,
      include_dax: true,
      include_vba: true,
    },
  });
};
