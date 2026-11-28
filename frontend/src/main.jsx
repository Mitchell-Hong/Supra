import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "bootstrap/dist/css/bootstrap.min.css"
//https://www.geeksforgeeks.org/reactjs/browserrouter-in-react/
import { BroswerRouter } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter> <App /> </BrowserRouter>
    </AuthProvider>
  </StrictMode >,
)
