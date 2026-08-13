import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ErrorBoundary from "./components/ErrorBoundary";
import ProtectedRoute from "./components/ProtectedRoute";
import AgentRoute from "./components/AgentRoute";

import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Profile from "./pages/Profile";
import EditProfile from "./pages/EditProfile";
import ChangePassword from "./pages/ChangePassword";

import CreateProperty from "./pages/CreateProperty";
import EditProperty from "./pages/EditProperty";
import MyProperties from "./pages/MyProperties";

import MyFavorites from "./pages/MyFavorites";
import MyBookings from "./pages/MyBookings";

import AgentDashboard from "./pages/AgentDashboard";
import AgentBookings from "./pages/AgentBookings";

import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminProperties from "./pages/AdminProperties";
import AdminBookings from "./pages/AdminBookings";
import AdminRoute from "./components/AdminRoute";

import NotFound from "./pages/NotFound";

function App() {
  return (
    <ErrorBoundary>
      <Toaster position="top-right" />
      <BrowserRouter>
        <Routes>

          {/* =================================
                    MAIN WEBSITE
                ================================= */}
          <Route element={<MainLayout />}>

            {/* Public Routes */}

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/properties"
              element={<Properties />}
            />

            <Route
              path="/properties/:id"
              element={<PropertyDetails />}
            />


            {/* =================================
                        USER ROUTES
                    ================================= */}

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile/edit"
              element={
                <ProtectedRoute>
                  <EditProfile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile/password"
              element={
                <ProtectedRoute>
                  <ChangePassword />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-bookings"
              element={
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-favorites"
              element={
                <ProtectedRoute>
                  <MyFavorites />
                </ProtectedRoute>
              }
            />


            {/* =================================
                        AGENT ROUTES
                    ================================= */}

            <Route
              path="/agent-dashboard"
              element={
                <AgentRoute>
                  <AgentDashboard />
                </AgentRoute>
              }
            />

            <Route
              path="/agent-bookings"
              element={
                <AgentRoute>
                  <AgentBookings />
                </AgentRoute>
              }
            />

            <Route
              path="/properties/create"
              element={
                <ProtectedRoute allowedRoles={["agent"]}>
                  <CreateProperty />
                </ProtectedRoute>
              }
            />

            <Route
              path="/properties/:id/edit"
              element={
                <ProtectedRoute allowedRoles={["agent"]}>
                  <EditProperty />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-properties"
              element={
                <ProtectedRoute allowedRoles={["agent"]}>
                  <MyProperties />
                </ProtectedRoute>
              }
            />

          </Route>


          {/* =================================
                    ADMIN ROUTES
                    IMPORTANT:
                    These are OUTSIDE MainLayout
                    so the normal Navbar is NOT shown.
                ================================= */}

          <Route
            path="/admin-dashboard"
            element={
              <AdminRoute>
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              </AdminRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <AdminLayout>
                  <AdminUsers />
                </AdminLayout>
              </AdminRoute>
            }
          />

          <Route
            path="/admin/properties"
            element={
              <AdminRoute>
                <AdminLayout>
                  <AdminProperties />
                </AdminLayout>
              </AdminRoute>
            }
          />

          <Route
            path="/admin/bookings"
            element={
              <AdminRoute>
                <AdminLayout>
                  <AdminBookings />
                </AdminLayout>
              </AdminRoute>
            }
          />


          {/* =================================
                    AUTHENTICATION
                ================================= */}

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />


          {/* =================================
                    404
                ================================= */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;