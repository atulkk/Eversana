const BASE_URL = "https://dummyjson.com";

function splitName(fullName) {
  const parts = fullName.trim().split(/\s+/);
  const firstName = parts[0];
  const lastName = parts.slice(1).join(" ") || "-";
  return { firstName, lastName };
}

export async function registerUser({ name, email, password }) {
  const { firstName, lastName } = splitName(name);

  const response = await fetch(`${BASE_URL}/users/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firstName, lastName, email, password }),
  });

  if (!response.ok) {
    throw new Error("Registration failed. Please try again.");
  }

  return response.json();
}

export async function getUsers() {
  const response = await fetch(`${BASE_URL}/users?limit=10`);

  if (!response.ok) {
    throw new Error("Could not load users.");
  }

  const data = await response.json();
  return data.users;
}
