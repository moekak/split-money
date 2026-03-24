import { Routes, Route } from "react-router-dom";
import Login from "./mobile/pages/Login";
import Signup from "./mobile/pages/Signup";
import { ROUTES } from "@/common/constants/routes";
import Dashboard from "@/mobile/pages/personal/Dashboard";
import Transaction from "@/mobile/pages/personal/Transaction";
import AddExpense from "@/mobile/pages/personal/AddExpense";

export function App() {
  return (
    <Routes>
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.SIGNUP} element={<Signup />} />
      <Route path={ROUTES.PERSONAL.DASHBOARD} element={<Dashboard />} />
      <Route path={ROUTES.PERSONAL.TRANSACTIONS} element={<Transaction />} />
      <Route path={ROUTES.PERSONAL.TRANSACTIONS} element={<Transaction />} />
      <Route path={ROUTES.PERSONAL.ADDEXPENSE} element={<AddExpense />} />
    </Routes>
  );
}
