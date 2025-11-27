const API_URL = "http://localhost:8000/api";

export const getDashboardData = async (userId) => {
  const res = await fetch(`${API_URL}/dashboard/${userId}`);
  return res.json();
};
