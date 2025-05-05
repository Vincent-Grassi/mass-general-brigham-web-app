import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import FootageCapture from './FootageCapture.tsx';
import { useSpeechText } from '@/components/contexts/context.ts';
import { useState } from 'react';
import { Camera } from 'lucide-react';

export function ASLButton() {
    const textContext = useSpeechText();
    const [text, setText] = useState<string>('');
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Camera
                    size={30}
                    className="ml-3 cursor-pointer text-black"
                    onClick={() => {
                        textContext.setText('');
                        setText('');
                    }}
                >
                    Edit Profile
                </Camera>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] border-5 border-primary text-primary">
                <div className="flex justify-center">
                    <FootageCapture text={text} setText={setText} />
                </div>
                <DialogClose>
                    <Button
                        onClick={() => {
                            textContext.setText(text);
                        }}
                    >
                        Confirm Text
                    </Button>
                </DialogClose>
            </DialogContent>
        </Dialog>
    );
}
