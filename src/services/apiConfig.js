// export const baseURL = "https://kawader17.areez.co";
export const baseURL = import.meta.env.VITE_API_BASE_URL;
export const apiClient = async (endpoint, options = {}) => {
  const url = `${baseURL}${endpoint}`;
  const token = localStorage.getItem("token");
  const config = {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    
    credentials: "include",
    ...options,
  };
  if (options.body instanceof FormData) {
    delete config.headers["Content-Type"];
  }
  const response = await fetch(url, config);
  const contentType = response.headers.get("content-type");
  let data;
  if (contentType && contentType.includes("application/json")) {
    data = await response.json();
  } else {
    data = await response.text();
  }
  if (!response.ok) {
    const error = new Error(data?.message || `HTTP Error: ${response.status}`);
    error.status = response.status;
    error.response = { data, status: response.status };
    throw error;
  }
  return data;
};
