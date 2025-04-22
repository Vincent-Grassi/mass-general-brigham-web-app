import { fetchChestnutPath, fetchPatriotPath } from '@/components/backend/pathfinding.ts';
import { Card, CardContent } from '@/components/ui/card.tsx';
import { Button } from '@/components/ui/button.tsx';
import { useContext, useEffect, useState } from 'react';
import { IconVolume } from '@tabler/icons-react';
import { PathContext, useMapContext, usePathContext } from '@/components/contexts/context.ts';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';

function textToSpeech(text: string) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'en-US';
    speech.voice = speechSynthesis.getVoices()[2];
    console.log(speechSynthesis.getVoices()[2]);
    window.speechSynthesis.speak(speech);
    console.log(speechSynthesis.getVoices());
}

export function Directions({
    startID,
    endID,
    building,
}: {
    startID: string;
    endID: string;
    building: string;
}) {
    const [step, setStep] = useState(0);
    const [direction, setDirection] = useState<[string, number, string][]>([]);
    const path = usePathContext();
    const map = useMapContext();

    useEffect(() => {
        if (path.currentPath) {
            setDirection(path.currentPath.direction);
            setStep(0);
        }
    }, [path.currentPath]);

    function mapPoint(lat: number, lng: number) {
        console.log('Map object:', map.map);
        console.log('LatLng:', lat, lng);
        console.log('Circle created:', leaflet.circle([lat, lng], { radius: 1 }));
        console.log('🧭 Context map _leaflet_id:', (map.map as any)?._leaflet_id);
        const circle = leaflet
            .circle([lat, lng], {
                color: 'red',
                fillColor: '#f03',
                fillOpacity: 0.5,
                radius: 1,
            })
            .addTo(map.map!);
        console.log('circle:', circle);
    }

    if (!path.currentPath) {
        return;
    }

    if (direction.length === 0) {
        return;
    }

    return (
        <Card className="border-3 border-accent bg-primary text-white">
            <CardContent className="w-full ">
                <span className="text-lg">Directions</span>
                <span className="block w-full h-[3px] bg-[#F2C063] align-middle m "></span>
                <div className=" flex flex-col">
                    {direction[step][0]} {direction[step][1]} meters
                </div>
                <div className="flex flex-row items-center justify-between pt-3">
                    <Button
                        disabled={step - 1 < 0}
                        className="bg-accent disabled:bg-gray disabled:cursor-not-allowed"
                        onClick={() => setStep(step - 1)}
                    >
                        Back
                    </Button>
                    <div>
                        {step + 1} / {direction.length}
                    </div>
                    <Button
                        disabled={step + 1 >= direction.length}
                        className="bg-accent disabled:bg-gray  disabled:cursor-not-allowed"
                        onClick={() => {
                            setStep(step + 1);
                            mapPoint(
                                path.currentPath!.path[step][0],
                                path.currentPath!.path[step][1]
                            );
                        }}
                    >
                        Next
                    </Button>
                </div>
                <div className="flex flex-row items-center justify-end pt-2">
                    <div
                        className={`rounded-full p-3  border-[#F2C063] border-2  hover:bg-[#033F73] cursor-pointer hover:brightness-95 transition
                      `}
                        onClick={() => {
                            textToSpeech(direction[step][0] + direction[step][1] + 'meters');
                        }}
                    >
                        <IconVolume className="h-5 w-5 text-[#F2C063]"></IconVolume>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export default Directions;
