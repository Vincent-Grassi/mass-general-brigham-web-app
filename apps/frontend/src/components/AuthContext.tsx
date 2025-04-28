import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

//Structure of the JWT payload
interface JwtPayload {
    sub: string; // User's unique identifier
    exp: number; // Expiration time
    permissions: string[]; // Array of permissions
    email: string;
}

//Define the context type
interface AuthContextType {
    access_token: string | null;
    isAuthenticated: boolean;
    isAdmin: boolean;
    email: string;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

// Creates the context with data from AuthContextType with default value undefined
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Function to decode the JWT and extract user data like permissions
function decodeJwtPayload(token: string): JwtPayload {
    const parts = token.split('.');
    if (parts.length !== 3) {
        throw new Error('Invalid JWT');
    }

    const payload = parts[1];

    //Base64 decode
    const decodedPayload = atob(payload);

    return JSON.parse(decodedPayload);
}

/**
 * AuthContext provider that wraps all functions with the data
 * @param children React element to render
 * @constructor not used for anything except syntax for header
 */
export function AuthProvider({ children }: { children: ReactNode }) {
    // UseState to set token value, initially null
    const [token, setToken] = useState<string | null>(() => localStorage.getItem('access_token'));

    // New state for admin status
    const [isAdmin, setIsAdmin] = useState<boolean>(false);

    const [email, setEmail] = useState<string>('');

    useEffect(() => {
        if (token) {
            localStorage.setItem('access_token', token); // Sets local storage item access_token to token if not null
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`; // Attaches the token to every HTTP request
            const decodedToken = decodeJwtPayload(token);
            const permissions = decodedToken.permissions || [];
            //const sub = decodedToken.sub;
            //console.log(sub);
            const email = decodedToken.email;
            //console.log(email);
            //console.log(token);

            setIsAdmin(permissions.includes('access:directory_admin')); //Check if the user has an admin permission
            setEmail(email);
        } else {
            localStorage.removeItem('access_token'); // If token is null, remove item access_token from local storage
            delete axios.defaults.headers.common['Authorization'];
            setIsAdmin(false); // Reset admin status if no token
        }
    }, [token]);

    /**
     * Login function that posts the username and password to backend to be authorized
     * @param username string from login page username field
     * @param password string from login page password field
     */
    const login = async (username: string, password: string) => {
        const resp = await axios.post(API_ROUTES.AUTHENTICATOR, { username, password });
        setToken(resp.data.access_token); // Set token on successful login
    };

    /**
     * Resets the token to null
     */
    const logout = () => {
        setToken(null);
    };

    // Returns provider with functions and data
    return (
        <AuthContext.Provider
            value={{
                access_token: token,
                isAuthenticated: !!token,
                isAdmin: isAdmin,
                email: email,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

/**
 * Function to access the context for Authorization
 */
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within the AuthProvider');
    return ctx;
}
