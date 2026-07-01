import axios from 'axios';

const http = axios.create({
  baseURL: 'http://localhost:9090',
  headers: { 'Content-Type': 'application/json' },
});

// ── Schools ──────────────────────────────────────────────────
export async function getSchools() {
  const { data } = await http.get('/school');
  return data;
}

export async function getSchoolById(id) {
  const { data } = await http.get(`/school/${id}`);
  return data;
}

export async function createSchool(payload) {
  const { data } = await http.post('/school', payload);
  return data;
}

// ── Students ─────────────────────────────────────────────────
export async function getStudents() {
  const { data } = await http.get('/student');
  return data;
}

export async function getStudentById(id) {
  const { data } = await http.get(`/student/${id}`);
  return data;
}

export async function createStudent(payload) {
  const { data } = await http.post('/student', payload);
  return data;
}

export async function updateStudent(id, payload) {
  const { data } = await http.put(`/student/${id}`, payload);
  return data;
}

export async function deleteStudent(id) {
  await http.delete(`/student/${id}`);
}

// ── Schools (write) ──────────────────────────────────────────
export async function updateSchool(id, payload) {
  const { data } = await http.put(`/school/${id}`, payload);
  return data;
}

export async function deleteSchool(id) {
  await http.delete(`/school/${id}`);
}

// ── Error helpers ─────────────────────────────────────────────
export function extractFieldErrors(axiosError) {
  const status = axiosError?.response?.status;
  const data   = axiosError?.response?.data;
  if (status === 400 && data && typeof data === 'object' && !data.error) {
    return data;
  }
  return null;
}

export function extractGlobalError(axiosError) {
  const data = axiosError?.response?.data;
  if (data?.error) return data.error;
  if (axiosError?.code === 'ERR_NETWORK') return 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.';
  return 'Ocorreu um erro inesperado.';
}
