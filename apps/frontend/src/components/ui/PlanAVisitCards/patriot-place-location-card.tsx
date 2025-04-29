import React from 'react';
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from '@/components/ui/card';

const ChestnutHillLocationCard = () => {
    return (
        <Card className="max-w-md mx-auto shadow-md border-primary border-2 rounded-2xl">
            <CardContent className="space-y-4 text-sm text-muted-foreground">
                <div>
                    <strong>Address:</strong><br />
                    850 Boylston Street<br />
                    Chestnut Hill, MA 02467
                </div>
                <div>
                    <strong>Phone Number:</strong><br />
                    800-294-9999
                </div>
                <div>
                    <strong>Hours of Operation:</strong><br />
                    Monday–Friday: 8:00 AM – 5:30 PM<br />
                    Saturday–Sunday: CLOSED
                </div>
            </CardContent>
        </Card>
    );
};

export default ChestnutHillLocationCard;