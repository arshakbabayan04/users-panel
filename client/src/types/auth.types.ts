export interface IRegisterForm {
  email: string;
  password: string;
  name: string;
}

export interface ILoginForm {
  email: string;
  password: string;
}

export interface ILoginResponse {
  message: string;
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}