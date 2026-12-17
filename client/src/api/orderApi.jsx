const BASE_URL = "/api/orders"

export const getAllOrders = async () => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/getall", {
    method: "GET",
    headers: { "auth": token}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};


export const getOrderForUser = async () => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/getusers", {
    method: "GET",
    headers: { "auth": token}
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

export const addOrder = async (orderInfo) => {
const token = localStorage.getItem("token");
  const response = await fetch(BASE_URL +"/add", {
    method: "POST",
    headers: { "auth": token,"Content-Type": "application/json"},
    body: JSON.stringify(orderInfo),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};