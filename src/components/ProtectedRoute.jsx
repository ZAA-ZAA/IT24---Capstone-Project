import { Navigate } from "react-router-dom";
import { useAuth } from '@/context/AuthContext';

export function ProtectedRoute({ children, allowedRoles = [] }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  // Remove authentication check - allow all access for now
  // if (!user) {
  //   return <Navigate to="/auth/sign-in" />;
  // }

  // Remove role validation - allow all roles for now
  // if (allowedRoles.length > 0 && !allowedRoles.includes(user?.user_type)) {
  //   // Redirect to appropriate dashboard based on user role
  //   switch (user.user_type) {
  //     case 'admin':
  //       return <Navigate to="/dashboard" />;
  //     case 'cemetery_staff':
  //       return <Navigate to="/dashboard/plots" />;
  //     case 'cashier':
  //       return <Navigate to="/dashboard/payments" />;
  //     case 'customer':
  //       return <Navigate to="/dashboard/my-plots" />;
  //     default:
  //       return <Navigate to="/dashboard" />;
  //   }
  // }

  return children;
}

export default ProtectedRoute; 