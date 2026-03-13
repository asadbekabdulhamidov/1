import api from './api';

export const getUsers = async () => {
  const res = await api.get('/users');
  return res.data.users;
};
export const getUsersId = async (id: any) => {
  const res = await api.get(`/users/${id}`);
  return res.data;
};
