const BASE_URL = "/api/pharmacy"

export const getAllPendingPharmacies = async () => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/getpending", {
    method: "GET",
    headers: { "auth": token}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

export const getAllAcceptedPharmacies = async () => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/getaccepted", {
    method: "GET",
    headers: { "auth": token}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

export const getPharmacyByID = async (id) => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/getbyid/" + id, {
    method: "GET",
    headers: { "auth": token,}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

export const deletePharmacy = async (id) => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/delete/" + id, {
    method: "DELETE",
    headers: { "auth": token,}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};


export const hardDeletePharmacy = async (id) => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/harddelete/" + id, {
    method: "DELETE",
    headers: { "auth": token,}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};


export const acceptPharmacy = async (id) => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/accept/" + id, {
    method: "PATCH",
    headers: { "auth": token,}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

