import type { IUser } from "../types/user.types";
import { useHttp } from "./http.hook"

export const useUsers = () => {
  const  { request, loading, error } = useHttp();

  const getUsers = () => request<IUser[]>('/api/users');

  const blockUsers = (userIds: string[]) => request('/api/users/block', 'PATCH', {userIds});

  const unBlockUsers = (userIds: string[]) => request('/api/users/unblock', 'PATCH', {userIds});

  const deleteUsers = (userIds: string[]) => request('/api/users/delete', 'DELETE', {userIds});

  const deleteUnverified = () => request('/api/users/delete-unverified', 'DELETE');

  
  return {
    getUsers, 
    blockUsers, 
    unBlockUsers, 
    deleteUsers, 
    deleteUnverified,
    loading, 
    error
  };
}