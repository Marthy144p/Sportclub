import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../services/authService";

function ProtectedRoute({ children }){
    if (!isAuthenticated()){
        return <Navigate to="/Login" replace />
    }

    return children    
}

export default ProtectedRoute