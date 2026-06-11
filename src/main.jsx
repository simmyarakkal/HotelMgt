import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import AuthContext from './common/ContextAPI/AuthContext.jsx'
import ContextShare from './common/ContextAPI/ContextShare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <ContextShare>
      <GoogleOAuthProvider clientId="445770578316-fqb1ujm5kbruuct6j17dqr5b0hcqq2d0.apps.googleusercontent.com"> 
        <AuthContext>     <App />
        </AuthContext>  </GoogleOAuthProvider>
        </ContextShare>
    </BrowserRouter>
  </StrictMode>,
)
