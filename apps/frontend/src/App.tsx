import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './components/NavBarComponent.tsx';
import PageFooter from '@/components/PageFooter.tsx';

function App() {
    return (
        <>
            <NavBar />
            <Outlet />
            <PageFooter />
        </>
    );
}

export default App;
