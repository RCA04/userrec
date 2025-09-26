import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/register";
import Login from "./pages/login";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/dashboard";
import ForgetPassword from "./components/forgetedpassword";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Register/>}/>
        <Route path='/' element={<Login/>}/>
        <Route path='/dashboard' element={
          <ProtectedRoute>
            <Dashboard/>
            </ProtectedRoute>
          }/>
        <Route path='/forgetpassword' element={<ForgetPassword/>}/>
        <Route path='*' element={<><h1>ERROR 404</h1></>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
