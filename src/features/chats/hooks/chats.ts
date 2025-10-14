import {
    useQuery,
    useMutation,
    useQueryClient,
    UseQueryOptions,
    UseMutationOptions,
  } from '@tanstack/react-query';
  import * as allApi from '../api/getAll';
  import * as oneApi from '../api/getOne';
  
  // === 1. CHATLARNI TYPE BO‘YICHA OLIB KELISH ===
  // /chats/get-all/:type => user | group | channel
  export const useChatsByType = (
    type: 'user' | 'group' | 'channel',
    options?: UseQueryOptions<any, Error>
  ) =>
    useQuery({
      queryKey: ['chats', type],
      queryFn: () => allApi.getAllChatsByType(type),
      enabled: !!type, // type mavjud bo‘lsa so‘rov yuboriladi
      ...options,
    });
  
  // === 2. BARCHA CHATLARNI OLIB KELISH ===
  // /chats/get-all
  export const useAllChats = (options?: UseQueryOptions<any, Error>) =>
    useQuery({
      queryKey: ['chats', 'all'],
      queryFn: allApi.getAllChats,
      ...options,
    });
  
  // === 3. BITTA CHATNI TYPE VA ID ORQALI OLIB KELISH ===
  // /chats/get-one/:type/:id
  export const useOneChat = (
    type?: 'user' | 'group' | 'channel',
    id?: string,
    options?: UseQueryOptions<any, Error>
  ) =>
    useQuery({
      queryKey: ['chat', type, id],
      queryFn: () => oneApi.getOneChat(type as string, id as string),
      enabled: !!type && !!id,
      ...options,
    });
  