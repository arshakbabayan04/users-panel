export type TSetState<T> = React.Dispatch<React.SetStateAction<T>>;

export interface IUser { 
  id: string;
  username: string;
  email: string;
  isBlocked: boolean;
  verifiedAt: string | null;
  lastLoginAt: string | null;
  createdAt?: string;
}