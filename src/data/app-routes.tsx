import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import Dashboard from "../pages/dashboard/dashboard/Dashboard";
import ConfigParamList from "../pages/dashboard/config-param/list";
import ConfigGroupList from "../pages/dashboard/config-group/list";
import RoleList from "../pages/dashboard/roles/list";
import UserList from "../pages/dashboard/users/list";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Default root route - redirect to dashboard */}
      <Route
        path='/'
        element={
          <Navigate
            to='/dashboard'
            replace
          />
        }
      />

      <Route
        path='/login'
        element={
          <AuthLayout>
            <Login />
          </AuthLayout>
        }
      />
      <Route
        path='/register'
        element={
          <AuthLayout>
            <Register />
          </AuthLayout>
        }
      />
      <Route
        path='/forgot-password'
        element={
          <AuthLayout>
            <ForgotPassword />
          </AuthLayout>
        }
      />
      <Route
        path='/dashboard'
        element={
          <DashboardLayout>
            <Dashboard />
          </DashboardLayout>
        }
      />
      <Route
        path='/dashboard/config-param'
        element={
          <DashboardLayout>
            <ConfigParamList />
          </DashboardLayout>
        }
      />
      <Route
        path='/dashboard/config-group'
        element={
          <DashboardLayout>
            <ConfigGroupList />
          </DashboardLayout>
        }
      />
      <Route
        path='/dashboard/users'
        element={
          <DashboardLayout>
            <UserList />
          </DashboardLayout>
        }
      />
      <Route
        path='/dashboard/roles'
        element={
          <DashboardLayout>
            <RoleList />
          </DashboardLayout>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
