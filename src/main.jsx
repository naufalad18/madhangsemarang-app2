import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Import Halaman
import RestaurantDetail from './pages/RestaurantDetail.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import TopicDetail from './pages/TopicDetail.jsx';
import EditRestaurantPage from './pages/EditRestaurantPage.jsx';
import SuggestPage from './pages/SuggestPage.jsx';
import AdminPage from './pages/AdminPage.jsx'; // Import halaman admin
import { AuthProvider } from './contexts/AuthContext.jsx';
import EditEventPage from './pages/EditEventPage.jsx';
import SuggestEventPage from './pages/SuggestEventPage.jsx';

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/restoran/:id", element: <RestaurantDetail /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/forum/:id", element: <TopicDetail /> },
  { path: "/admin/restoran/edit/:id", element: <EditRestaurantPage /> },
  { path: "/suggest", element: <SuggestPage /> },
  // Tambahkan rute untuk halaman admin di sini
  { 
    path: "/admin/dashboard", 
    element: <AdminPage /> 
  }, 
  {
    path: "/admin/events/edit/:id",
    element: <EditEventPage />,
  },// Pastikan ada koma di sini
  {
    path: "/suggest-event",
    element: <SuggestEventPage />,
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);