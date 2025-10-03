// src/features/todos/todosService.js
import api from '../../services/api'; // از api.js

export const getTodos = async () => {
  const response = await api.get('/api/todos/byUser'); // GetTodosByUser
  return response.data;
};

export const addTodo = async (title) => {
  const response = await api.post('/api/todos/create', { title }); // CreateTodo
  return response.data;
};

export const updateTodoTitle = async (id, title) => {
  const response = await api.put('/api/todos/updateTitle', { id, title }); // UpdateTitle
  return response.data;
};

export const markAsDone = async (id) => {
  const response = await api.put('/api/todos/markAsDone', { id }); // MarkAsDone
  return response.data;
};

export const deleteTodo = async (id) => {
  const response = await api.delete(`/api/todos/${id}`); // فرض بر delete با id
  return response.data;
};