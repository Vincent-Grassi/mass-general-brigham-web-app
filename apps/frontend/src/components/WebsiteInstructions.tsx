import React, { useState, useEffect } from 'react';
import { ArrowLeft, CircleCheckBig } from 'lucide-react';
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
import { motion } from 'framer-motion';

type WebsiteInstructionsProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export default function WebsiteInstructions({ open, onOpenChange }: WebsiteInstructionsProps) {
    const [tourStarted, setTourStarted] = useState(false);
    const [tipIndex, setTipIndex] = useState(0);
    const [finishedOpen, setFinishedOpen] = useState(false);

    useEffect(() => {
        if (!localStorage.getItem('hasSeenTour') && open === false) {
            onOpenChange(true);
        }
    }, []);

    const handleSkip = () => {
        localStorage.setItem('hasSeenTour', 'true');
        onOpenChange(false);
        setTourStarted(false);
    };

    const handleStartTour = () => {
        localStorage.setItem('hasSeenTour', 'true');
        onOpenChange(false);
        setTourStarted(true);
        setTipIndex(0);
    };

    const advanceTour = () => {
        if (tipIndex < tips.length - 1) {
            setTipIndex(tipIndex + 1);
        } else {
            setFinishedOpen(true);
            setTourStarted(false);

            setTimeout(() => {
                setFinishedOpen(false);
            }, 1500);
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
            component: (
                <>
                    <video key="serviceLog" autoPlay loop muted playsInline width="600">
                        <source src="/ServiceLog.mp4" type="video/mp4" />
                    </video>
                </>
            ),
        },
    ];

    return (
        <>
            <AlertDialog open={open} onOpenChange={onOpenChange}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            First time visiting the Brigham & Women's Hospital Site?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            Run through our quick tour for an overview on how to navigate our site!
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="justify-end space-x-2">
                        <AlertDialogCancel onClick={handleSkip}>Skip</AlertDialogCancel>
                        <InteractiveHoverButton onClick={handleStartTour}>
                            Take the Tour!
                        </InteractiveHoverButton>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <AlertDialog open={tourStarted} onOpenChange={setTourStarted}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{tips[tipIndex].title}</AlertDialogTitle>
                        <AlertDialogDescription className="py-5">
                            {tips[tipIndex].component}
                            <br />
                            {tips[tipIndex].description}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="justify-between">
                        <AlertDialogCancel onClick={handleSkip}>Exit</AlertDialogCancel>
                        <div className="flex space-x-2">
                            <Button
                                disabled={tipIndex === 0}
                                onClick={() => setTipIndex((i) => i - 1)}
                            >
                                <ArrowLeft /> Previous
                            </Button>
                            <InteractiveHoverButton onClick={advanceTour}>
                                Next Tip
                            </InteractiveHoverButton>
                        </div>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            <AlertDialog open={finishedOpen} onOpenChange={setFinishedOpen}>
                <AlertDialogContent className="inline-block w-auto max-w-min p-6">
                    <AlertDialogHeader className="text-center p-0">
                        <AlertDialogTitle className="text-lg mb-2">All Set!</AlertDialogTitle>
                    </AlertDialogHeader>

                    <AlertDialogDescription className="flex justify-center p-0">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1.2, 1] }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                        >
                            <CircleCheckBig className="text-primary h-16 w-16" />
                        </motion.div>
                    </AlertDialogDescription>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
