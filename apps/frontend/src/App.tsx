import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './components/NavBarComponent.tsx';

function App() {
    return (
        <>
            <NavBar />  {/* Rendered on every page */}
            <Outlet />  {/* Render your pages here */}
        </>
    );
}

export default App;


