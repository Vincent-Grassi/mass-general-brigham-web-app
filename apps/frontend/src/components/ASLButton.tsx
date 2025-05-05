import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import FootageCapture from './FootageCapture.tsx';
import { useSpeechText } from '@/components/contexts/context.ts';
import { useState } from 'react';

export function DialogDemo() {
    const textContext = useSpeechText();
    const [text, setText] = useState<string>('');
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    onClick={() => {
                        textContext.setText('');
                        setText('');
                    }}
                >
                    Edit Profile
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] border-5 border-primary">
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
