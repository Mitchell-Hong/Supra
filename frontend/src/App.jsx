// https://stackoverflow.com/questions/76293653/how-do-i-set-up-a-route-when-i-am-calling-other-functions-in-my-app-jsx-file-in
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import AllItems from "./pages/AllItems";
import CreateItem from "./pages/CreateItem";
import ItemDetail from "./pages/ItemDetail";
import Register from "./pages/Register";
import Login from "./pages/Login";
import MyInventory from "./pages/MyInventory";

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<AllItems />} />
        <Route path="/items/new" element={<ProtectedRoute> <CreateItem /> </ProtectedRoute>} />
        <Route path="/items/:id" element={<ItemDetail />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/my-inventory" element={<ProtectedRoute> <MyInventory /> </ProtectedRoute>} />
      </Routes>
    </>
  )
}