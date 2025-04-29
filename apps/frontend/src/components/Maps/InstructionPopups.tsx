import { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

const instructionSteps = [
    {
        title: 'Welcome to Map Editor',
        content:
            'This is the map-editor component! Here you can edit the nodes and edges of different buildings. Use ',
        position: 'top-1/2 left-1/2',
    },
    {
        title: 'Map',
        content: 'This is the map!',
        position: 'top-1/2 left-5',
    },
    {
        title: 'Edit and Add Nodes',
        content: 'This is how we add new nodes and edit existing nodes!',
        position: 'top-1/2 right-5',
    },
];

const InstructionPopups = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
    const [step, setStep] = useState(0);

    // step through each step in instructions
    const handleNext = () => {
        if (step < instructionSteps.length - 1) {
            setStep(step + 1);
        } else {
            onClose();
            setStep(0);
        }
    };

    return (
        <Dialog
            open={open}
            onOpenChange={(isOpen) => {
                if (!isOpen) onClose();
            }}
        >
            <DialogContent className={`absolute ${instructionSteps[step].position} w-80`}>
                <DialogHeader>
                    <DialogTitle>{instructionSteps[step].title}</DialogTitle>
                </DialogHeader>
                <div className="py-4">{instructionSteps[step].content}</div>
                <DialogFooter>
                    <Button onClick={handleNext}>
                        {step === instructionSteps.length - 1 ? 'Close' : 'Next'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default InstructionPopups;
