import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const getOneChat = async (type: string, id: string) => {
  const res = await axios.get(`${BASE_URL}/chats/get-one/${type}/${id}`);
  return res.data;
};
