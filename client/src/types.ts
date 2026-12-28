export interface IUser { 
  id: string;
  email: string;
  password: string;
  isBlocked: boolean;
  verifiedAt: string | null;
  lastLoginAt: string | null;
  createdAt: string;
}