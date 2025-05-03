import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavigateFunction } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardFooter, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import axios from 'axios';

const AverageFeedbackCard: () => JSX.Element = () => {
    const [averageRating, setAverageRating] = useState<number | null>(null);
    const [description, setDescription] = useState<string>('');
    const navigate: NavigateFunction = useNavigate();

    useEffect(() => {
        // get average rating from the backend
        const fetchAverageRating = async () => {
            try {
                const response = await axios.get('/api/feedback');
                const avgRating = response.data.averageRating;
                const roundedRating = parseFloat(avgRating.toFixed(1));
                setAverageRating(roundedRating);

                // has a conditoonal description baed on how good the ratigns are
                if (avgRating < 2) {
                    setDescription('We really need to work on our user experience.');
                } else if (avgRating >= 2 && avgRating < 3) {
                    setDescription('There’s room for improvement, but we’re getting there!');
                } else if (avgRating >= 3 && avgRating < 4) {
                    setDescription('Good job, but we can still do better!');
                } else if (avgRating >= 4) {
                    setDescription('Awesome work! Your customers love you!');
                }
            } catch (error) {
                console.error('Error fetching average rating:', error);
            }
        };

        fetchAverageRating();
    }, []);

    return (
        <Card className="max-w-[375px]">
            <CardHeader>
                <CardTitle>User Feedback</CardTitle>
            </CardHeader>
            <CardContent>
                <CardContent className=" flex flex-col justify-center items-center">
                    <img
                        src="/feedbackstar.gif"
                        alt="star for feed back"
                        className="size-40 object-cover"
                    />
                </CardContent>

                {/* show avg rating */}
                {averageRating !== null ? (
                    <div className="flex justify-center items-center">
                        <div className="text-4xl font-bold text-blue-900">
                            {averageRating} / 5
                        </div>
                    </div>
                ) : (
                    <div className="text-center text-lg text-gray-500">Loading rating...</div>
                )}

                {/* renders description based on level of rating */}
                {averageRating !== null && (
                    <div className="text-center mt-4 text-lg text-gray-700">
                        {description}
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

export default AverageFeedbackCard;
