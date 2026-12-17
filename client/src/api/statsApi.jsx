const BASE_URL = "/api/stats"

export const getAllStats = async () => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/get", {
    method: "GET",
    headers: { "auth": token}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};
