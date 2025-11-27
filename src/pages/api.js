const API_URL = "http://localhost:8000/api";

// =====================================
//  LOGIN
// =====================================
export const login = async (email, password) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  return res.json();
};

// =====================================
//  DASHBOARD DATA
// =====================================
export const getDashboardData = async (userId) => {
  const res = await fetch(`${API_URL}/dashboard/${userId}`);
  return res.json();
};

// =====================================
//  PRODUCTOS – CRÉDITOS
// =====================================
export const getCreditos = async () => {
  const res = await fetch(`${API_URL}/creditos`);
  return res.json();
};

// =====================================
//  PRODUCTOS – INVERSIONES
// =====================================
export const getInversiones = async () => {
  const res = await fetch(`${API_URL}/inversiones`);
  return res.json();
};

// =====================================
//  CREAR UNA SOLICITUD DE CRÉDITO
// =====================================
export const solicitarCredito = async (data) => {
  const res = await fetch(`${API_URL}/solicitar-credito`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

// =====================================
//  CREAR NUEVA INVERSIÓN
// =====================================
export const crearInversion = async (data) => {
  const res = await fetch(`${API_URL}/crear-inversion`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

// =====================================
//  GUARDAR LEAD
// =====================================
export const saveLead = async (data) => {
  const res = await fetch(`${API_URL}/lead`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

// =====================================
//  PAGOS DE CRÉDITO
// =====================================
export const getPagosCredito = async (id) => {
  const res = await fetch(`${API_URL}/credito/${id}/pagos`);
  return res.json();
};
