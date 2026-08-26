import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login/>}/>
      <Route path="/" element={<ProtectedRoute><Layout><Dashboard/></Layout></ProtectedRoute>}/>
      <Route path="/employees" element={<ProtectedRoute><Layout><Employees/></Layout></ProtectedRoute>}/>
    </Routes>
  </BrowserRouter>;
}