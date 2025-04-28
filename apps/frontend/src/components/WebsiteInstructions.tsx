import React, { useState, useEffect } from 'react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { InteractiveHoverButton } from '@/components/ui/InteractiveHoverButton';

const WebsiteInstructions: () => JSX.Element = () => {
    const [open, setOpen] = useState(false);

    useEffect((): void => {
        const hasSeen: string | null = localStorage.getItem('hasSeenTour');
        if (!hasSeen) {
            setOpen(true);
        }
    }, []);

    const handleSkip: () => void = () => {
        localStorage.setItem('hasSeenTour', 'true');
        setOpen(false);
    };

    const handleStartTour: () => void = () => {
        localStorage.setItem('hasSeenTour', 'true');
        setOpen(false);
        //need to bring to actual tour here
    };

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent className="scale-120">
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        First time visiting the Mass Brigham and Women's Site?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        Run through our quick tour to find the resources you need in no time!
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={handleSkip}>Skip</AlertDialogCancel>
                    <InteractiveHoverButton onClick={handleStartTour}>
                        Take the Tour!
                    </InteractiveHoverButton>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default WebsiteInstructions;
