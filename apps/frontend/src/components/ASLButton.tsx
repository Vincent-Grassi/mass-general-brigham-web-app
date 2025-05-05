import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import PhotageCapture from './PhotageCapture';
import { useSpeechText } from '@/components/contexts/context.ts';

export function DialogDemo() {
    const textContext = useSpeechText();
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    onClick={() => {
                        textContext.setText('');
                    }}
                >
                    Edit Profile
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] border-5 border-primary">
                <div className="flex justify-center">
                    <PhotageCapture />
                </div>
                <DialogClose>
                    <Button>Confirm Text</Button>
                </DialogClose>
            </DialogContent>
        </Dialog>
    );
}
