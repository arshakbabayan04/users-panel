import Login from "../pages/login/Login";
import Register from "../pages/register/Register";
import UsersList from "../pages/usersList/UsersList";

export const routes = [
  {
    path: '/register',
    element: <Register/>,
    isPrivate: false
  },
  {
    path: '/login',
    element: <Login/>,
    isPrivate: false
  },
  {
    path: '/users',
    element: <UsersList/>,
    isPrivate: true
  }
]