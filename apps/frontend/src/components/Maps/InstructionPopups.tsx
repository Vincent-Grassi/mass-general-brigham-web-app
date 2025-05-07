import { useState } from 'react';
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import image from './../../../public/MapEditorInstructions/blankMapEditor.png';
import tooltipclip from '../../../public/MapEditorInstructions/mapeditortooltip.mp4';
import switchLocations from '../../../public/MapEditorInstructions/SwitchingLocations2.mp4';
import switchFloors from '../../../public/MapEditorInstructions/SwitchingFloors2.mp4';
import dragNodes from '../../../public/MapEditorInstructions/draggingnodes.mp4';
import addNodes from '../../../public/MapEditorInstructions/AddingNode2.mp4';
import updateNodes from '../../../public/MapEditorInstructions/UpdateNode2.mp4';
import deleteNodes from '../../../public/MapEditorInstructions/DeleteNode2.mp4';
import saveChanges from '../../../public/MapEditorInstructions/Save2.mp4';

const instructionSteps = [
    {
        title: 'Welcome to Map Editor',
        image: image,
        content: 'hi',
    },
    {
        title: 'Switch Locations',
        video: switchLocations,
        content: 'no image',
    },
    {
        title: 'Switch Floors',
        video: switchFloors,
        content: 'no image',
    },
    {
        title: 'Hover Over Nodes',
        video: tooltipclip,
        content: 'no image',
    },
    {
        title: 'Drag Nodes',
        video: dragNodes,
        content: 'no image',
    },
    {
        title: 'Add Nodes',
        video: addNodes,
        content: 'no image',
    },
    {
        title: 'Update Nodes',
        video: updateNodes,
        content: 'no image',
    },
    {
        title: 'Delete Nodes',
        video: deleteNodes,
        content: 'no image',
    },
    {
        title: 'Save Changes',
        video: saveChanges,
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

    const { title, video, content } = instructionSteps[step];

    return (
        <Dialog
            open={open}
            onOpenChange={(isOpen) => {
                if (!isOpen) onClose();
            }}
        >
            <DialogContent
                className={`absolute top-100 flex flex-col items-center gap-6 bg-transparent border-none shadow-none`}
            >
                <div className="text-center text-xl font-semibold text-white drop-shadow-lg">
                    {instructionSteps[step].title}
                </div>

                <div className="w-130 h-130 rounded-full overflow-hidden shadow-xl flex items-center justify-center">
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
