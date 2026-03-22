import { Routes, Route } from "react-router-dom";
import Login from "./mobile/pages/Login";
import Signup from "./mobile/pages/Signup";
import { ROUTES } from "@/common/constants/routes";
import Dashboard from "@/mobile/pages/personal/Dashboard";

export function App() {
  return (
    <Routes>
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.SIGNUP} element={<Signup />} />
      <Route path={ROUTES.PERSONAL.DASHBOARD} element={<Dashboard />} />
    </Routes>
  );
}
