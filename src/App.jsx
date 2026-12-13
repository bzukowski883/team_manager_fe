import { useContext, useEffect, useRef} from 'react'
import { BrowserRouter, Routes, Route, Outlet, Navigate } from "react-router-dom";
import WebSocketService from './services/WebSocketService.js';

import "./styles/tokens.css"
import "./styles/layout.css"
import "./styles/mainComponent.css"

import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Signup from './components/signup';
import SomethingWentWrong from './components/Error';
import { AuthContext, AuthProvider } from './contexts/AuthContext.jsx';

function App() {

  const WSService = useRef(WebSocketService)
  useEffect(() => {
          WSService.current.connect();
          return () => {
              WSService.current.disconnect();
          };
      }, []);
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard currentScreen="Calendar" />} />
            <Route path="/Calendar" element={<Dashboard currentScreen="Calendar" />} />
            <Route path="/Messages" element={<Dashboard currentScreen="Messages" />} />
            <Route path="/JiraBoard" element={<Dashboard currentScreen="JiraBoard" />} />
          </Route>
          <Route path="/sign-in" element={<Login/>}/>
          <Route path="/sign-up" element={<Signup/>}/>
          <Route path="*" element={(<div className='page-not-found'><SomethingWentWrong errorCode={404} errorMessage='Unknown URL' /></div>)}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

function ProtectedRoute() {
    const { isAuthenticated } = useContext(AuthContext)

    console.log(isAuthenticated)
    
    if (!isAuthenticated) {
        return <Navigate to="/sign-in" replace />
    }

    return <Outlet />
}

export default App
