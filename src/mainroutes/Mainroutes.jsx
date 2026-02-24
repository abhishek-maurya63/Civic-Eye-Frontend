import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Issues from "../pages/Issues/Issues";
import Profile from "../pages/Profile/Profile";
import Home from "../pages/Home/Home";

// Pages

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const user = useSelector((state) => state.auth?.user);

  if (!user) {
    return <Login />; // or <Navigate to="/login" />
  }

  return children;
};

const MainRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />

      <Route
        path="/issues"
        element={
          <ProtectedRoute>
            <Issues />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default MainRoutes;
