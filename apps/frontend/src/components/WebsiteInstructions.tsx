import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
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
import { Button } from '@/components/ui/button.tsx';

const WebsiteInstructions: () => JSX.Element = () => {
    const [open, setOpen] = useState(false);
    const [tourStarted, setTourStarted] = useState(false);
    const [tipIndex, setTipIndex] = useState(0);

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
        setTourStarted(true);
        //need to bring to actual tour here
    };

    const advanceTour: () => void = () => {
        if (tipIndex !== tips.length - 1) {
            setTipIndex(tipIndex + 1);
        }
    };

    const regressTour: () => void = () => {
        if (tipIndex === 0) {
            setTipIndex(0);
        } else {
            setTipIndex(tipIndex - 1);
        }
    };

    const tips: { title: string; description: string; component: JSX.Element }[] = [
        {
            title: 'Plan A Visit!',
            description:
                'Plan your next visit with ease using our directory of departments! Find contact information and services for each location through a simplified list of our departments',
            component: (
                <>
                    <video key="visit" autoPlay loop muted playsInline width="600">
                        <source src="/PlanAVisit.mp4" type="video/mp4" />
                    </video>
                </>
            ),
        },
        {
            title: 'Navigation',
            description:
                'Use our new pathfinding tool to find the best route for your next appointment, featuring a step-by-step guide all the way to the check-in desk!',
            component: (
                <>
                    <video key="nav" autoPlay loop muted playsInline width="600">
                        <source src="/NavigationButtonNew.mp4" type="video/mp4" />
                    </video>
                </>
            ),
        },
        {
            title: 'Service Requests',
            description:
                'From language interpreters to sanitation, find and request all the services you may need throughout your day at the hospital using our service request system.',
            component: (
                <>
                    <video key="service" autoPlay loop muted playsInline width="600">
                        <source src="/ServiceRequests.mp4" type="video/mp4" />
                    </video>
                </>
            ),
        },
        {
            title: 'Services Data & Statistics',
            description:
                'Monitor all the operations of our services within our Service Request Log and Data tables, featuring various helpful statistical models to help you optimize your work flow.',
            component: <></>,
        },
    ];

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent>
                {tourStarted ? (
                    <>
                        <AlertDialogHeader>
                            <AlertDialogTitle>{tips[tipIndex].title}</AlertDialogTitle>
                            <AlertDialogDescription className="py-5">
                                {tips[tipIndex].component}
                                <br />
                                {tips[tipIndex].description}
                            </AlertDialogDescription>
                            <AlertDialogFooter>
                                <AlertDialogCancel onClick={handleSkip}>Exit</AlertDialogCancel>
                                <Button onClick={regressTour}>
                                    <ArrowLeft />
                                    Previous
                                </Button>
                                <InteractiveHoverButton onClick={advanceTour}>
                                    Next Tip
                                </InteractiveHoverButton>
                            </AlertDialogFooter>
                        </AlertDialogHeader>
                    </>
                ) : (
                    <>
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                First time visiting the Mass Brigham and Women's Site?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                                Run through our quick tour to find the resources you need in no
                                time!
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel onClick={handleSkip}>Skip</AlertDialogCancel>
                            <InteractiveHoverButton onClick={handleStartTour}>
                                Take the Tour!
                            </InteractiveHoverButton>
                        </AlertDialogFooter>
                    </>
                )}
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default WebsiteInstructions;
