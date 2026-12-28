import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router";
import { useHttp } from "../hooks/http.hook";

const PrivateRoute = ({children}: {children: ReactNode}) => {
  const [isAuth, setIsAuth] = useState<boolean | null>(null);
  const {request} = useHttp();

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setIsAuth(false);
        return
      }

      try {
        await request("/api/auth/me");
        setIsAuth(true);
      } catch {
        localStorage.removeItem("token");
        setIsAuth(false);
      }
    }
    checkAuth();
  }, [request])

  if (isAuth === null) return <p>Checking authentication...</p>

  return isAuth ? children : <Navigate to="/login" replace/>
}
 
export default PrivateRoute;