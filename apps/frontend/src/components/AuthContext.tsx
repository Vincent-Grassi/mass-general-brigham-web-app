import React,
{createContext,
    ReactNode,
    useContext,
    useEffect,
    useState} from 'react'

import axios from 'axios'
import {API_ROUTES} from "common/src/constants.ts";


// Holds the data associated with logging through JWT
interface AuthContextType {
    access_token: string | null
    isAuthenticated: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

// Creates the context with data from AuthContextType with default value undefinde
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthContext provider that wraps all functions with the data
 * @param children React element to render
 * @constructor not used for anything except syntax for header
 */
export function AuthProvider({ children}: {children: ReactNode}) {
    // UseState to set token value, initially null
    const [token, setToken] = useState<string | null>(
        () => localStorage.getItem('access_token') // Gets access_token from local storage if user has signed in
    );


    useEffect(() => {
        if (token) {
            localStorage.setItem('access_token', token); // Sets local storage item access_token to token if not null
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`; // Attaches the token to every http request so checkJwt can access the token data for backend app.use(ROUTE, checkJWT, exampleRoute)
        } else {
            localStorage.removeItem('access_token'); // If token is null it removes item access_token from local storage
            delete axios.defaults.headers.common['Authorization'];
        }
    }, [token]);

    /**
     * Login function that posts the username and password to backend to be authorized
     * @param username string from login page username field
     * @param password string from login page password field
     */
    const login = async( username: string, password: string) => {
        const resp = await axios.post(API_ROUTES.AUTHENTICATOR, {username, password});
        setToken(resp.data.access_token);
    };

    /**
     * Resets the token to null
     */
    const logout = () => {
        setToken(null);
    };

    // Retruns provider with functions and data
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

/**
 * functions containing the context for Authorization
 */
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within the AuthProvider');
    return ctx;
}