// export async function registerUser(data: any) {
//   const response = await fetch(
//     "https://hfz8k8j6rf.execute-api.ap-south-1.amazonaws.com/default/users",
//     {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(data),
//     }
//   );
//   return response.json();
// }

import { API_ROUTES } from "../constants";

const BASE_URL = import.meta.env.VITE_API_URL;

if (!BASE_URL) {
  throw new Error("VITE_API_URL is undefined at runtime");
}

console.log("API BASE URL =", BASE_URL);

export async function registerUser(data: any) {
  const res = await fetch(`${BASE_URL}${API_ROUTES.USERS}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function loginUser(data: any) {
  const res = await fetch(`${BASE_URL}${API_ROUTES.LOGIN}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json(); // should return { token, role }
}

export async function listUsers() {
  const res = await fetch(`${BASE_URL}${API_ROUTES.LIST_USERS}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  return res.json();
}

export async function getUserById(id: any) {
  const res = await fetch(`${BASE_URL}${API_ROUTES.GET_USER_BY_ID}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(id),
  });
  return res.json();
}

export async function updateUser(data: any) {
  const res = await fetch(`${BASE_URL}${API_ROUTES.UPDATE_USER}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}
