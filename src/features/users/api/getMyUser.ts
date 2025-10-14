import api from "@/features/axiosInstance";
import { User } from "../types";

export const getMyUser = async () => {
  const res = await api.get<{message : string,user : User}>('/users/my');
  return res.data.user
};
