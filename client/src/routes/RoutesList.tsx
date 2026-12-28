import { Navigate, Route, BrowserRouter as Router, Routes} from "react-router";
import { routes } from "./list";
import PrivateRoute from "../components/PrivateRoute";
import PublicRoute from "../components/PublicRoute";

const RoutesList = () => {
  return ( 
    <Router>
      <Routes>
        {routes.length && routes.map((route) => (
          <Route 
            key={route.path}
            path={route.path}
            element={route.isPrivate ? <PrivateRoute>{route.element}</PrivateRoute> : <PublicRoute>{route.element}</PublicRoute>}
          />
        ))}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
 
export default RoutesList;