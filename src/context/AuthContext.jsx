import { createContext, useContext, useState, useEffect } from "react";
import { saveCurrentUser, getCurrentUser, clearCurrentUser } from '../utils/LocalStorage';

const AuthContext = createContext();
export const AuthProvider = ({children}) => {
  const [currentUser, setcurrentUser] = useState(null)
  useEffect(() => {
    const user = getCurrentUser()
    if (user)
      setcurrentUser(user)
  }, []);

  const login = (user) => {
    setcurrentUser(user)
    saveCurrentUser(user)
  }

  const logout = () => {
    setcurrentUser(null)
    clearCurrentUser()
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
    {children}
    </AuthContext.Provider>
  )
}
export const useAuth = () => {
  return useContext(AuthContext)
}