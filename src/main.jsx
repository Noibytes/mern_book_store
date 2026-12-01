import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './ContexAPI/ContextShare.jsx'
import RouteGuard from './ContexAPI/RouteGuard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId="320666730469-v8b4q0qocie6bje2b41alm011cfg4cn3.apps.googleusercontent.com">

      <ContextShare>
        <RouteGuard>
           <App />
        </RouteGuard>
       
      </ContextShare>
       
      
      </GoogleOAuthProvider>
   
    </BrowserRouter>
    
  </StrictMode>,
)
