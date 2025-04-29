import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const FaulknerLocationCard: React.FC = () => {
    return (
        <Card className="border-primary border-2 shadow-md bg-white w-fit max-w-md">
            <CardContent className="space-y-4 text-base text-[#122140]">
                <div>
                    <strong>Address:</strong><br />
                    850 Boylston Street<br />
                    Chestnut Hill, MA 02467
                </div>
                <div>
                    <strong>Phone Number:</strong><br />
                    800-294-9999
                </div>
                <div className="mt-2">
                    <strong>Hours of Operation:</strong><br />
                    Monday: 8:00 AM – 5:30 PM <br />
                    Tuesday: 8:00 AM – 5:30 PM <br />
                    Wednesday: 8:00 AM – 5:30 PM <br />
                    Thursday: 8:00 AM – 5:30 PM <br />
                    Friday: 8:00 AM – 5:30 PM <br />
                    Saturday: CLOSED <br />
                    Sunday: CLOSED
                </div>
            </CardContent>
        </Card>
    );
};

export default FaulknerLocationCard;