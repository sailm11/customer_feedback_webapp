import { Toaster } from "react-hot-toast";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Dashboard from "./pages/Admin/Dashboard";
import UserFeedbacks from "./pages/Admin/UserFeedbacks";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateFeedback from "./pages/User/CreateFeedback";
import MyFeedbacks from "./pages/User/MyFeedback";

export default function App() {
  return (
    <Router>
        <Toaster position="top-right" toastOptions={{
        style: { background: "#1e293b", color: "#fff", border: "1px solid #3b82f6" },
      }}/>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

      
        <Route path="/feedback/create" element={<CreateFeedback />} />
        <Route path="/feedback/list" element={<MyFeedbacks />} />

     
        <Route path="/admin/dashboard" element={<Dashboard />} />


        <Route path="/admin/feedbacks/:userId" element ={< UserFeedbacks />} />
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  );
}
