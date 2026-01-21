import axios from "axios"

const api = axios.create({
  baseURL: 'http://localhost:5000', // Backend URL'niz
  timeout: 5000, // İstek zaman aşımı süresi
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getTodos = () => api.get("lists");

