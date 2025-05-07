import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';

const AuthButtons = () => {
    const { loginWithRedirect, logout, isAuthenticated, user } = useAuth0();

    return (
        <div>
            {isAuthenticated ? (
                <>
                    <p>Welcome, {user?.name}</p>
                    <button onClick={() => logout({
                        logoutParams: {
                            returnTo: window.location.origin,
                        }
                    })}>
                        Log Out
                    </button>
                </>
            ) : (
                <button onClick={() => loginWithRedirect({
                    appState: {
                        returnTo: location.pathname,
                    }
                })}>
                    Log In
                </button>
            )}
        </div>
    );
};

export default AuthButtons;
