import axios from "axios";


const API_URL = "http://localhost:8084/api/employees";


// Add Employee

export const addEmployee = (employee) => {

    return axios.post(API_URL, employee);

};



// Get All Employees

export const getEmployees = () => {

    return axios.get(API_URL);

};



// Get Employee By Id

export const getEmployeeById = (id) => {

    return axios.get(`${API_URL}/${id}`);

};



// Update Employee

export const updateEmployee = (id, employee) => {

    return axios.put(`${API_URL}/${id}`, employee);

};



// Delete Employee

export const deleteEmployee = (id) => {

    return axios.delete(`${API_URL}/${id}`);

};