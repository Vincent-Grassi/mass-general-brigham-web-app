import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { EmployeeDropDown } from '@/components/formPackage/EmployeeDropDown';
import { useAuth } from '@/components/AuthContext.tsx';

export function CreateConversationButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [member, setMember] = useState<string | null>(null);
    const { email } = useAuth();

    const handleCreateConversation = async () => {
        console.log('Creating conversation with members:', member);

        //api route
        try {
            const response = await axios.post(API_ROUTES.CONVERSATIONS + '/create', {
                members: member ? [email, member] : [],
            });

            console.log('Conversation created:', response.data.message);
        } catch (error) {
            console.error('Error creating conversation:', error);
        }

        setIsOpen(false);
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button>Create Conversation</Button>
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create a New Conversation</DialogTitle>
                    <DialogDescription>
                        Select the employee to add to the conversation:
                    </DialogDescription>
                </DialogHeader>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        handleCreateConversation();
                    }}
                >
                    {/*Select an employee from the Employee database*/}
                    <div className="mt-4">
                        <EmployeeDropDown value={member} onChange={setMember} />
                    </div>

                    <div className="mt-4 flex justify-end">
                        <Button type="submit" disabled={!member} className="w-full">
                            Create Conversation
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
