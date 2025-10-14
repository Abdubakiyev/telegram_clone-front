import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const getAllChatsByType = async (type: 'user' | 'group' | 'channel') => {
  const res = await axios.get(`${BASE_URL}/chats/get-all/${type}`);
  return res.data;
};

export const getAllChats = async () => {
  const res = await axios.get(`${BASE_URL}/chats/get-all`);
  return res.data;
};
