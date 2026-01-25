import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "../components/NavBar";
import { getUser,clearAuth } from "../utils/auth";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PropertyList from "../pages/PropertyList";
import PropertyDetails from "../pages/PropertyDetails";
import CreateProperty from "../pages/CreateProperty";

import ProtectedRoute from "./ProtectedRoute";
import OwnerRoute from "./OwnerRoute";
import EditProperty from "../pages/EditProperty";
import Favorites from "../pages/Favorites";
import OwnerOffers from "../pages/OwnerOffers";



export default function AppRoutes() {
  const [user, setUser] = useState(getUser());
  const authenticated = !!user;
  const role = user?.role;

 

  const handleLogout = () => {
    clearAuth();
    setUser(null);
    window.location.href = "/login";
  };


  useEffect(() => {
    const syncAuth = () => setUser(getUser());
    window.addEventListener("storage", syncAuth);
    return () => window.removeEventListener("storage", syncAuth);
  }, []);


  return (
    <BrowserRouter>
      {authenticated && (
        <NavBar role={role} onLogout={handleLogout} />
      )}

      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <PropertyList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/properties/:id"
          element={
            <ProtectedRoute>
              <PropertyDetails />
            </ProtectedRoute>
          }
        />

        <Route
            path="/properties/create"
            element={
                <ProtectedRoute>
                    <OwnerRoute>
                        <CreateProperty />
                    </OwnerRoute>
                </ProtectedRoute>
            }
        />
        <Route
          path="/properties/:id/edit"
            element={
              <ProtectedRoute>
                <OwnerRoute>
                  <EditProperty />
                </OwnerRoute>
              </ProtectedRoute>
            }
        />
        <Route
          path="/favorites"
          element={
            <ProtectedRoute>
              <Favorites />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/offers"
          element={
            <OwnerRoute>
              <OwnerOffers />
            </OwnerRoute>
          }
        />


      </Routes>
    </BrowserRouter>
  );
}
