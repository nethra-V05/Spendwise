import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Login from './pages/login'
import Budgets from './pages/budgets'
import Dashboard from './pages/dashboard'
import Reports from './pages/reports'
import Transactions from './pages/transactions'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Register from './pages/register'
import Admin from './pages/admin/adminlayout'
import AdminLogin from './pages/admin/adminlogin'
import AdminDashboard from './pages/admin/admindashboard'


function App() {
  const [count, setCount] = useState(0)

  return (
  <BrowserRouter>
  <Routes>
    <Route path ="/login" element={<Login/>}/>
    <Route path ="/register" element={<Register/>}/>
    <Route path ="/budgets" element={<Budgets/>}/>
    <Route path ="/dashboard" element={<Dashboard/>}/>
    <Route path ="/reports" element={<Reports/>}/>
    <Route path ="/transactions" element={<Transactions/>}/>
    <Route path ="/admin" element={<Admin/>}>
           <Route path ="adminlogin" element={<AdminLogin/>}/>
           <Route path ="admindashboard" element={<AdminDashboard/>}/>
           
        </Route>
    
  </Routes>
  </BrowserRouter>
  )
}

export default App