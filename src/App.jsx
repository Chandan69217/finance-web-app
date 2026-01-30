import { Routes, Route, Navigate } from "react-router-dom";
import SignInSignUp from "./pages/Auth/SignInSignUp";
import Profile from "./pages/profile/profile";
import DashboardLayout from "./pages/dashboard_layout/dashboard_layout";
import AdminDashboard from "./pages/admin_dashboard/admin_dashboard";
import WelcomeLetter from "./pages/profile/WelcomeLetter";
import IdentityCard from "./pages/profile/IdentityCard";
import ChangePassword from "./components/change_password/ChangePassword";
import UsersList from "./pages/users/UserList";
import AddUser from "./pages/users/AddUser";



function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Routes>

      <Route path="/" element={<SignInSignUp />} />

    
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout/>
          </ProtectedRoute>
        }
      >

        <Route index element={<AdminDashboard />} />

        // profile routes

        <Route path="profile" element={<Profile/>} />
        <Route path="welcome-letter" element={<WelcomeLetter/>} />
        <Route path="identity-card" element={<IdentityCard/>} />
        <Route path="change-password" element={<ChangePassword/>}/>

        // user list 
        <Route path="all-user" element={<UsersList/>}/>
        <Route path="add-user" element={<AddUser/>}/>

      </Route>

    </Routes>
  );
}



export default App;


