const BASE_URL = "/api/auth"

export const registerRequest = async (userData) => {
  const response = await fetch(BASE_URL +"/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);
  return data;
};

export const login = async (credentials) => {
  const response = await fetch(BASE_URL + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message);

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.dispatchEvent(new Event("auth-change"));
  }
  
  return data;
};