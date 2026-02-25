import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Issues from "../pages/Issues/Issues";
import Profile from "../pages/Profile/Profile";
import Home from "../pages/Home/Home";
import { setCredentials } from "../store/reducers/authSlice";

// Pages

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const user = useSelector((state) => state.auth?.user);
  // console.log("ProtectedRoute - user:", user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const MainRoutes = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth?.user);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser && !user) {
      dispatch(setCredentials(JSON.parse(storedUser)));
    }
    setIsLoading(false);
  }, [dispatch, user]);

  if (isLoading) return <div>Loading...</div>;

  return (
    <Routes>
      {/* Public Routes */}
      {/* Redirect to home if already logged in */}
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <Login />}
      />
      <Route
        path="/register"
        element={user ? <Navigate to="/" replace /> : <Register />}
      />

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
