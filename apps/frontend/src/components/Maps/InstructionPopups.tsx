import { useState } from 'react';
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import image from './../../../public/partriotplace-20-1-22-3.png';

const instructionSteps = [
    {
        title: 'Welcome to Map Editor',
        content: 'hi',
    },
    {
        title: 'Welcome to Map Editor',
        image: image,
        content: 'no image',
    },
    {
        title: 'Welcome to Map Editor',
        video: image,
        content: 'no image',
    },
];

const InstructionPopups = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
    const [step, setStep] = useState(0);

    const handleNext = () => {
        if (step < instructionSteps.length - 1) {
            setStep(step + 1);
        } else {
            onClose();
            setStep(0);
        }
    };

    const { title, image, video, content } = instructionSteps[step];

    return (
        <Dialog
            open={open}
            onOpenChange={(isOpen) => {
                if (!isOpen) onClose();
            }}
        >
            <DialogContent
                className={`absolute flex flex-col items-center gap-6 bg-transparent border-none shadow-none`}
            >
                <div className="text-center text-xl font-semibold text-white drop-shadow-lg">
                    {instructionSteps[step].title}
                </div>

                <div className="w-80 h-80 rounded-full overflow-hidden shadow-xl flex items-center justify-center bg-white">
                    {video ? (
                        <video
                            src={video}
                            loop
                            autoPlay
                            muted
                            className="w-full h-full object-cover"
                        />
                    ) : image ? (
                        <img src={image} alt={content} className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-center text-lg">{content}</div>
                    )}
                </div>

                <DialogFooter className="flex justify-center">
                    <Button variant="secondary" onClick={handleNext}>
                        {step === instructionSteps.length - 1 ? 'Close' : 'Next'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default InstructionPopups;
