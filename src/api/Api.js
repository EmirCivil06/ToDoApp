import axios from "axios"

const api = axios.create({
  baseURL: 'http://localhost:5000', // Backend URL
  timeout: 5000, // timeout
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getLists = () => api.get("items");
export const getTodos = () =>
  api.get("items").then(response => {
    console.log("API Response:", response.data); // Debug log
    return response.data.flatMap(list => list.todos)
  });
export const getListItems = (Id="") => api.get(`items/${Id}`)