import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for persistent session
        const storedUser = localStorage.getItem('user_email');
        if (storedUser) {
            setUser({ email: storedUser });
        }
        setLoading(false);
    }, []);

    const login = (email) => {
        setUser({ email });
        localStorage.setItem('user_email', email);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user_email');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
