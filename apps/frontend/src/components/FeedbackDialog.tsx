import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from 'axios';

export function FeedbackDialog() {
    const [rating, setRating] = useState(0);
    const [comments, setComments] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isOpen, setIsOpen] = useState(true); // Dialog visibility state

    useEffect(() => {
        //auto open dialog
        setIsOpen(true);
    }, []);

    // visual to int
    const handleStarClick = (index: number) => {
        setRating(index + 1);
    };

    const handleCommentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setComments(e.target.value);
    };

    // handles setting request to backend
    const submitRating = async () => {
        setLoading(true);
        setError(null);
        try {
            // post request to backend
            await axios.post('/api/feedback', { rating, comments });
            console.log('Rating and comments submitted:', rating, comments);
            setLoading(false);
            setIsOpen(false);
        } catch (err) {
            console.error('Error submitting feedback', err);
            setLoading(false);
            setError('Could not submit feedback.');
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Enjoying our application?</DialogTitle>
                    <DialogDescription>
                        We’d love to hear your thoughts! Please take a moment to rate your experience and share any feedback that can help us improve our application.
                    </DialogDescription>
                </DialogHeader>

                {/* stars from https://flowbite.com/docs/components/rating/*/}
                <div className="flex justify-center mb-5">
                    {[...Array(5)].map((_, index) => (
                        <svg
                            key={index}
                            className={`w-12 h-12 mx-2 ${index < rating ? "text-yellow-300" : "text-gray-300"}`}
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="currentColor"
                            viewBox="0 0 22 20"
                            onClick={() => handleStarClick(index)} // handles when star is clicked and converts it to number
                        >
                            <path
                                d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"
                            />
                        </svg>
                    ))}
                </div>

                {/* comments section */}
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="comments" className="text-right">
                        Comments
                    </Label>
                    <Input
                        id="comments"
                        value={comments}
                        onChange={handleCommentChange}
                        className="col-span-3"
                        placeholder="Your comments here"
                    />
                </div>

                {/* in case theres an error */}
                {error && <p className="text-red-500 mt-2">{error}</p>}

                <DialogFooter>
                    <Button
                        type="button"
                        onClick={submitRating}
                        disabled={loading}
                    >
                        {loading ? 'Submitting...' : 'Submit'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}


