import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './components/NavBarComponent.tsx';

function App() {
    return (
        <>
            <NavBar />
            <Outlet />
        </>
    );
}

export default App;


