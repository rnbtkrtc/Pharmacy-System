const BASE_URL = "/api/campaigns"

export const getAllCampaigns = async () => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/getall", {
    method: "GET",
    headers: { "auth": token}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

export const addCampaign = async (medicineInfo) => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/add", {
    method: "POST",
    headers: { "auth": token,"Content-Type": "application/json"},
    body: JSON.stringify(medicineInfo),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

export const deleteCampaign = async (id) => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/delete/" + id, {
    method: "DELETE",
    headers: { "auth": token,}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};