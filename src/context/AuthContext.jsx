import React, { createContext, useContext, useState, useEffect } from 'react';
import { ROLES } from '../utils/roles';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // { role, name, ... }
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate checking session
        const storedUser = localStorage.getItem('lms_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = (role) => {
        const mockUser = {
            role,
            name: `Mock ${role}`,
            email: `${role.toLowerCase().replace(' ', '.')}@example.com`,
            id: Date.now(),
        };
        setUser(mockUser);
        localStorage.setItem('lms_user', JSON.stringify(mockUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('lms_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};
