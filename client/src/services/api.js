import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const fetchEmployees = () => API.get('/employees');
export const addEmployee = (data) => API.post('/employees', data);
export const updateEmployee = (id, data) => API.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => API.delete(`/employees/${id}`);

export const fetchSalaries = () => API.get('/salaries');
export const createSalary = (data) => API.post('/salaries', data);
export const paySalary = (id) => API.patch(`/salaries/${id}/pay`);
