const BASE_URL = "/api/medicines"

export const getAllMedicine = async () => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/getall", {
    method: "GET",
    headers: { "auth": token}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

export const addMedicine = async (medicineInfo) => {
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

export const updateMedicine = async (id, medicineInfo) => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/update/" + id, {
    method: "PUT",
    headers: { "auth": token,"Content-Type": "application/json"},
    body: JSON.stringify(medicineInfo),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

export const deleteMedicine = async (id) => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/delete/" + id, {
    method: "DELETE",
    headers: { "auth": token,}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

