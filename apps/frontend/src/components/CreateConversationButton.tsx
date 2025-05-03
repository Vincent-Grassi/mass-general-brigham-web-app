import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input'; // Assuming you have an Input component
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts'; // Import axios

export function CreateConversationButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [member, setMember] = useState(''); // State to hold the member input

    const handleCreateConversation = async () => {
        console.log('Creating conversation with member:', member);

        try {
            const response = await axios.post(API_ROUTES.CONVERSATIONS + '/create', {
                members: [member], // Assuming member is an array of members
            });

            console.log('Conversation created:', response.data.message);
        } catch (error) {
            console.error('Error creating conversation:', error);
        }

        setIsOpen(false); //Close the dialog after submission
    };

    return (
        <>
            {/* Trigger button to open the dialog */}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogTrigger asChild>
                    <Button>Create Conversation</Button>
                </DialogTrigger>

                {/* Dialog content */}
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Create a New Conversation</DialogTitle>
                        <DialogDescription>
                            Enter the name of the member you want to add to the conversation:
                        </DialogDescription>
                    </DialogHeader>

                    {/* Form for adding the member */}
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleCreateConversation();
                        }}
                    >
                        <div>
                            <label
                                htmlFor="member"
                                className="block text-sm font-medium text-gray-700"
                            >
                                Member Name
                            </label>
                            <Input
                                id="member"
                                type="text"
                                value={member}
                                onChange={(e) => setMember(e.target.value)}
                                className="mt-1"
                                required
                            />
                        </div>

                        {/* Submit Button */}
                        <div className="mt-4 flex justify-end">
                            <Button type="submit">Create Conversation</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
