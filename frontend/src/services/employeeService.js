import api from "./api";

export const createEmployee = async (Data) => {
  const res = await api.post("/employee/createEmployee", Data);
  return res.data;
};

export const getEmployees = async () => {
  const res = await api.get("/employee/getEmployees");  
  return res.data.data;  // ← THIS IS THE FIX! Access the nested 'data' array
}


export const deleteEmployee = async (id) => {
  const res = await api.delete(`/employee/deleteEmployee/${id}`);
  return res.data;
}