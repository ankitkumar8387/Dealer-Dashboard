import axios from 'axios';
const client = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 8000
});

export const fetchDealers = async () => {
  const res = await client.get('/dealers');
  return res.data;
};

export const updateDealer = async (id, payload) => {
  const res = await client.put(`/dealers/${id}`, payload);
  return res.data;
};

export const createDealer = async (payload) => {
  const res = await client.post('/dealers', payload);
  return res.data;
};
