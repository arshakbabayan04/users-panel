import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router";

const PrivateRoute = ({children}: {children: ReactNode}) => {
  const [isAuth, setIsAuth] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => setIsAuth(res.ok))
      .catch(() => setIsAuth(false))
  }, [])

  return isAuth ? children : <Navigate to="/login" replace/>
}
 
export default PrivateRoute;