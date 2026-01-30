import { useState } from "react";
import { useEffect } from "react";
import { createContext } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState(null)
    const [type, setType] = useState(null)
    useEffect(() => {
        const token = JSON.parse(localStorage.getItem('token'))
        setAuth(token)

        setType(JSON.parse(localStorage.getItem('type')))
    }, [])


    return (
        <AuthContext.Provider value={{ auth, setAuth, type, setType }}>
            {children}
        </AuthContext.Provider>
    )
}