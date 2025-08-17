import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AdminRoute from './components/auth/AdminRoute';

// Import all page components
import App from './App.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import CreatePostPage from './pages/CreatePostPage.jsx';
import PostEditor from './pages/PostEditor.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx';
import NoticeBoardPage from './pages/NoticeBoardPage.jsx';
import EventsPage from './pages/EventsPage.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      // Public routes
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/signup', element: <SignUpPage /> },
      { path: '/forgot-password', element: <ForgotPasswordPage /> },
      
      // Logged-in user routes
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/create-post', element: <CreatePostPage /> },
      { path: '/post-editor/:category', element: <PostEditor /> },
      { path: '/profile', element: <ProfilePage /> },
      { path: '/notice-board', element: <NoticeBoardPage /> },
      { path: '/events', element: <EventsPage /> },
      { path: '/post/:postId', element: <div>View Post Page</div> }, 
      
      // Admin-only route
      {
        path: '/admin',
        element: (
          <AdminRoute>
            <AdminPage />
          </AdminRoute>
        ),
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);