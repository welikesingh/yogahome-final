import axios from 'axios';

const envBase = (typeof process !== 'undefined' && process.env && process.env.API_BASE_URL) || null;
const origin = (typeof window !== 'undefined' && window.location && window.location.origin) ? window.location.origin.replace(/\/$/, '') : '';
const baseURL = envBase || (origin ? `${origin}/api` : '/api');

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' }
});

// Instructors
export const listInstructors = () => api.get('/instructors').then(r => r.data);
export const addInstructor  = (payload) => api.post('/instructors', payload).then(r => r.data);
export const deleteInstructor = (id) => api.delete(`/instructors/${id}`).then(r => r.data);

// Customers
export const listCustomers = () => api.get('/customers').then(r => r.data);
export const addCustomer  = (payload) => api.post('/customers', payload).then(r => r.data);
export const deleteCustomer = (id) => api.delete(`/customers/${id}`).then(r => r.data);
export const toggleCustomer = (id) => api.patch(`/customers/${id}/toggle`).then(r => r.data);

// Packages
export const listPackages = () => api.get('/packages').then(r => r.data);
export const addPackage  = (payload) => api.post('/packages', payload).then(r => r.data);
export const deletePackage = (id) => api.delete(`/packages/${id}`).then(r => r.data);

// Classes
export const listClasses = () => api.get('/classes').then(r => r.data);
export const addClass  = (payload) => api.post('/classes', payload).then(r => r.data);
export const deleteClass = (id) => api.delete(`/classes/${id}`).then(r => r.data);

// Attendance
export const listAttendance = () => api.get('/attendance').then(r => r.data);
export const addAttendance  = (payload) => api.post('/attendance', payload).then(r => r.data);
export const deleteAttendance = (id) => api.delete(`/attendance/${id}`).then(r => r.data);
export const toggleAttendance = (id) => api.patch(`/attendance/${id}/toggle`).then(r => r.data);
