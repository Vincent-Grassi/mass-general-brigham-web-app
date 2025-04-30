import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NavBar from "@/components/NavBarComponent.tsx";
import NavBarComponent from "@/components/NavBarComponent.tsx";

const NotificationComponent: () => false | JSX.Element = () => {
    const [showBanner, setShowBanner] = useState(true);

    const handleClose: () => void = () => {
        setShowBanner(false);
    };


    return (

        showBanner && (
            <div
                style={{
                    top: '60px',
                    left: 0,
                    width: '100%',
                    backgroundColor: '#d1261a',
                    color: 'white',
                    textAlign: 'center',
                    padding: '20px 0',
                    fontSize: '1.5rem',
                    zIndex: 9999,
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'left',
                        fontSize: '21px',
                        maxWidth: '100%',
                        margin: '0 auto',
                        padding: '0 40px',
                    }}
                >
                    <span>
                        This website is a term project exercise for WPI CS 3733 Software Engineering (Prof. Wong) and is not to be confused with the actual Brigham & Women’s Hospital website.
                    </span>
                    <button
                        onClick={handleClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'white',
                            fontSize: '40px',
                            cursor: 'pointer',
                        }}
                        aria-label="x notif"
                    >
                        &times;
                    </button>
                </div>
            </div>
        )
    );
};

export default NotificationComponent;
