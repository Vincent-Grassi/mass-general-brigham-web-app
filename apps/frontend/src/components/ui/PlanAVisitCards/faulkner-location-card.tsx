import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const FaulknerLocationCard: React.FC = () => {
    return (
        <Card className="border-primary border-2 shadow-md bg-white">
            <CardHeader>
                <CardTitle className="text-2xl text-primary">Visitor Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-base text-[#122140]">
                <div>
                    <strong>Address:</strong><br />
                    850 Boylston Street<br />
                    Chestnut Hill, MA 02467
                </div>
                <div>
                    <strong>Phone:</strong><br />
                    800-294-9999
                </div>
                <div>
                    <strong>Hours of Operation:</strong><br />
                    Monday–Friday: 8:00 AM – 5:30 PM <br />
                    Saturday–Sunday: CLOSED
                </div>
                <div>
                    <strong>Parking Information:</strong><br />
                    Free on-site parking. Valet service available weekdays.
                </div>
                <div>
                    <strong>Directions:</strong><br />
                    Use our Navigation Page to help find your way there!
                </div>
            </CardContent>
        </Card>
    );
};

export default FaulknerLocationCard;