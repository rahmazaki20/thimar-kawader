import { apiClient } from "./apiConfig";

export const getModelData = ({ model, filter }) => {
  const url = `/api/v1/get_data?model=${model}`;

  return apiClient(url, {
    method: "POST",
    body: JSON.stringify({ filter }),
  });
};
