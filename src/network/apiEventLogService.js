const API_URL = "http://localhost:8080/api-event";

export const fetchApiEventLogs = async (filters) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(filters),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch logs");
  }

  return response.json();
};
