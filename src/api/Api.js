import axios from "axios"

const api = axios.create({
  baseURL: 'http://localhost:5000', // Backend URL
  timeout: 5000, // timeout
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getLists = () => api.get("items");
export const fetchList = (listId) => api.get(`items/${listId}`)