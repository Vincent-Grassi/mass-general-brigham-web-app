import React,
{createContext,
    ReactNode,
    useContext,
    useEffect,
    useState} from 'react'

import axios from 'axios'
import {API_ROUTES} from "common/src/constants.ts";

interface AuthContextType {
    access_token: string | null
    isAuthenticated: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children}: {children: ReactNode}) {
    const [token, setToken] = useState<string | null>(
        () => localStorage.getItem('access_token')
    );
    useEffect(() => {
        if (token) {
            localStorage.setItem('access_token', token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        } else {
            localStorage.removeItem('access_token');
            delete axios.defaults.headers.common['Authorization'];
        }
    }, [token]);
    const login = async( username: string, password: string) => {
        const resp = await axios.post(API_ROUTES.AUTHENTICATOR, {username, password});
        setToken(resp.data.access_token);
    };

    const logout = () => {
        setToken(null);
    };

    return (
        <AuthContext.Provider
            value={{
                access_token: token,
            isAuthenticated: !!token,
            login,
            logout
        }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within the AuthProvider');
    return ctx;
}