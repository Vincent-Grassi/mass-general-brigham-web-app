import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogContent,

} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

export default function NotificationComponent() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        setIsOpen(true);
    }, [location]);

    // for when we press i understand
    const handleClose = () => {
        setIsOpen(false);
    };

    return (
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
            <AlertDialogContent className="w-96 p-6">
                <div className="text-lg font-semibold">IMPORTANT INFORMATION!</div>
                <div className="text-sm mt-2">
                    This web application is strictly a CS3733-D25 Software Engineering class project for Prof. Wilson Wong at WPI.
                </div>
                <div className="mt-4 flex justify-end space-x-2">
                    <AlertDialogAction onClick={handleClose}>
                        <Button> I Understand </Button>
                    </AlertDialogAction>
                </div>
            </AlertDialogContent>
        </AlertDialog>
    );
}
