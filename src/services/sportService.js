import { getToken } from "./authService";

const API_URL = "http://localhost:3000/api/Sport";

function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`
  };
}

export async function getSports() {
  const response = await fetch(API_URL, {
    headers: authHeaders()
  });

  return response.json();
}

export async function createSport(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(data)
  });

  return response.json();
}

export async function updateSport(id, data) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(data)
  });

  return response.json();
}

export async function deleteSport(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: authHeaders()
  });

  return response.json();
}

export async function updateSportStatus(id, status) {
  const response = await fetch(`${API_URL}/${id}/status`, {
    method: "PATCH",
    headers: authHeaders(),
    body: JSON.stringify({ status })
  });

  return response.json();
}