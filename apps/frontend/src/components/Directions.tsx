import { Card, CardContent } from '@/components/ui/card.tsx';
import { Button } from '@/components/ui/button.tsx';
import { useEffect, useState, useRef } from 'react';
import {
    IconArrowDown,
    IconArrowUp,
    IconCornerUpLeft,
    IconCornerUpRight,
    IconElevator,
    IconMapPin,
    IconQuestionMark,
    IconVolume,
} from '@tabler/icons-react';
import { usePathContext, usePointContext } from '@/components/contexts/context.ts';
import { ScrollArea } from '@/components/ui/scroll-area';

//This makes sure voices are all loaded in, dont comment out
speechSynthesis.getVoices();

function textToSpeech(text: string) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'en-US';
    speech.voice = speechSynthesis.getVoices()[2];
    console.log(speechSynthesis.getVoices()[2]);
    window.speechSynthesis.speak(speech);
    console.log(speechSynthesis.getVoices());
}

export function Directions() {
    const [step, setStep] = useState(0);
    const [direction, setDirection] = useState<[string, number, string][]>([]);
    const path = usePathContext();
    const point = usePointContext();
    const [instruction, setInstruction] = useState<string>('');
    const [unit, setUnit] = useState<string>('feet');

    function convert(value: number) {
        switch (unit) {
            case 'meters':
                return value;
            case 'feet':
                return Math.round(value * 3.28084);
            case 'smoots':
                return Math.round(value * 0.587613);
            default:
                return value;
        }
    }

    useEffect(() => {
        if (path.currentPath) {
            setDirection(path.currentPath.direction);
            setStep(0);
            const splitup = path.currentPath.direction[0][0].split(' ');
            if (splitup.length > 1) {
                setInstruction(splitup[0] + splitup[1]);
            } else setInstruction(splitup[0]);
        }
    }, [path.currentPath]);

    useEffect(() => {
        if (path.currentPath) {
            console.log('current step', path.currentPath!.path[step]);
            mapPoint(
                path.currentPath!.path[step].m_latitude,
                path.currentPath!.path[step].m_longitude
            );
            const splitup = path.currentPath.direction[step][0].split(' ');
            if (splitup.length > 1) {
                setInstruction(splitup[0] + splitup[1]);
            } else setInstruction(splitup[0]);
        }
    }, [step]);

    function mapPoint(lat: number, lng: number) {
        point.setPoint([lat, lng]);
    }

    if (!path.currentPath) {
        return;
    }

    if (direction.length === 0) {
        return;
    }

    let directionIcon;
    console.log('instruction', instruction);
    switch (instruction) {
        case 'Move forward':
            directionIcon = <IconArrowUp className="h-10 w-10" />;
            break;
        case 'Turn right':
            directionIcon = <IconCornerUpRight className="h-10 w-10" />;
            break;
        case 'Turn left':
            directionIcon = <IconCornerUpLeft className="h-10 w-10" />;
            break;
        case 'Turn behind':
            directionIcon = <IconArrowDown className="h-10 w-10" />;
            break;
        case 'Use the':
            directionIcon = <IconElevator className="h-10 w-10" />;
            break;
        case 'Destination':
            directionIcon = <IconMapPin className="h-10 w-10" />;
            break;
        default:
            directionIcon = <IconQuestionMark className="h-10 w-10" />;
            break;
    }

    return (
        <Card className="border-3 border-accent bg-primary text-white">
            <CardContent className="w-full">
                <span className="text-lg">
                    Directions
                    <div className="flex space-x-2 pt-2 pb-2">
                        <Button
                            variant="ghost"
                            className={`px-4 py-1 rounded-lg text-white ${
                                unit === 'meters'
                                    ? 'bg-accent'
                                    : 'hover:bg-accent hover:text-primary'
                            }`}
                            onClick={() => setUnit('meters')}
                        >
                            Meters
                        </Button>
                        <Button
                            variant="ghost"
                            className={`px-4 py-1 rounded-lg text-white ${
                                unit === 'feet' ? 'bg-accent' : 'hover:bg-accent hover:text-primary'
                            }`}
                            onClick={() => setUnit('feet')}
                        >
                            Feet
                        </Button>
                        <Button
                            variant="ghost"
                            className={`px-4 py-1 rounded-lg text-white ${
                                unit === 'smoots'
                                    ? 'bg-accent'
                                    : 'hover:bg-accent hover:text-primary'
                            }`}
                            onClick={() => setUnit('smoots')}
                        >
                            Smoots
                        </Button>
                    </div>
                </span>
                <span className="block w-full h-[3px] bg-[#F2C063] align-middle m "></span>

                <ScrollArea className="h-[230px] w-full bg-card rounded-md mt-2">
                    <ul className="space-y-2 p-2">
                        {direction.map(([instructionText, distance, extra], index) => {
                            const instructionWords = instructionText.split(' ');
                            let stepInstruction = instructionWords[0];
                            if (instructionWords.length > 1) {
                                stepInstruction = instructionWords[0] + instructionWords[1];
                            }
                            console.log(instructionText);
                            let icon;
                            switch (stepInstruction) {
                                case 'Moveforward':
                                    icon = <IconArrowUp className="h-6 w-6" />;
                                    break;
                                case 'Turnright':
                                    icon = <IconCornerUpRight className="h-6 w-6" />;
                                    break;
                                case 'Turnleft':
                                    icon = <IconCornerUpLeft className="h-6 w-6" />;
                                    break;
                                case 'Turnbehind':
                                    import { Card, CardContent } from '@/components/ui/card.tsx';
                                    import { Button } from '@/components/ui/button.tsx';
                                    import { useEffect, useState } from 'react';
                                    import {
                                        IconArrowDown,
                                        IconArrowUp,
                                        IconCornerUpLeft,
                                        IconCornerUpRight,
                                        IconElevator,
                                        IconMapPin,
                                        IconQuestionMark,
                                        IconVolume,
                                    } from '@tabler/icons-react';
                                    import {
                                        usePathContext,
                                        usePointContext,
                                    } from '@/components/contexts/context.ts';
                                    import { ScrollArea } from '@/components/ui/scroll-area';

                                    //This makes sure voices are all loaded in, dont comment out
                                    speechSynthesis.getVoices();

                                    function textToSpeech(text: string) {
                                        const speech = new SpeechSynthesisUtterance(text);
                                        speech.lang = 'en-US';
                                        speech.voice = speechSynthesis.getVoices()[2];
                                        console.log(speechSynthesis.getVoices()[2]);
                                        window.speechSynthesis.speak(speech);
                                        console.log(speechSynthesis.getVoices());
                                    }

                                    export function Directions() {
                                        const [step, setStep] = useState(0);
                                        const [direction, setDirection] = useState<
                                            [string, number, string][]
                                        >([]);
                                        const path = usePathContext();
                                        const point = usePointContext();
                                        const [instruction, setInstruction] = useState<string>('');
                                        const [unit, setUnit] = useState<string>('feet');

                                        function convert(value: number) {
                                            switch (unit) {
                                                case 'meters':
                                                    return value;
                                                case 'feet':
                                                    return Math.round(value * 3.28084);
                                                case 'smoots':
                                                    return Math.round(value * 0.587613);
                                                default:
                                                    return value;
                                            }
                                        }

                                        useEffect(() => {
                                            if (path.currentPath) {
                                                setDirection(path.currentPath.direction);
                                                setStep(0);
                                                const splitup =
                                                    path.currentPath.direction[0][0].split(' ');
                                                if (splitup.length > 1) {
                                                    setInstruction(splitup[0] + splitup[1]);
                                                } else setInstruction(splitup[0]);
                                            }
                                        }, [path.currentPath]);

                                        useEffect(() => {
                                            if (path.currentPath) {
                                                console.log(
                                                    'current step',
                                                    path.currentPath!.path[step]
                                                );
                                                mapPoint(
                                                    path.currentPath!.path[step].m_latitude,
                                                    path.currentPath!.path[step].m_longitude
                                                );
                                                const splitup =
                                                    path.currentPath.direction[step][0].split(' ');
                                                if (splitup.length > 1) {
                                                    setInstruction(splitup[0] + splitup[1]);
                                                } else setInstruction(splitup[0]);
                                            }
                                        }, [step]);

                                        function mapPoint(lat: number, lng: number) {
                                            point.setPoint([lat, lng]);
                                        }

                                        if (!path.currentPath) {
                                            return;
                                        }

                                        if (direction.length === 0) {
                                            return;
                                        }

                                        let directionIcon;
                                        console.log('instruction', instruction);
                                        switch (instruction) {
                                            case 'Move forward':
                                                directionIcon = (
                                                    <IconArrowUp className="h-10 w-10" />
                                                );
                                                break;
                                            case 'Turn right':
                                                directionIcon = (
                                                    <IconCornerUpRight className="h-10 w-10" />
                                                );
                                                break;
                                            case 'Turn left':
                                                directionIcon = (
                                                    <IconCornerUpLeft className="h-10 w-10" />
                                                );
                                                break;
                                            case 'Turn behind':
                                                directionIcon = (
                                                    <IconArrowDown className="h-10 w-10" />
                                                );
                                                break;
                                            case 'Use the':
                                                directionIcon = (
                                                    <IconElevator className="h-10 w-10" />
                                                );
                                                break;
                                            case 'Destination':
                                                directionIcon = (
                                                    <IconMapPin className="h-10 w-10" />
                                                );
                                                break;
                                            default:
                                                directionIcon = (
                                                    <IconQuestionMark className="h-10 w-10" />
                                                );
                                                break;
                                        }

                                        return (
                                            <Card className="border-3 border-accent bg-primary text-white">
                                                <CardContent className="w-full">
                                                    <span className="text-lg">
                                                        Directions
                                                        <div className="flex space-x-2 pt-2 pb-2">
                                                            <Button
                                                                variant="ghost"
                                                                className={`px-4 py-1 rounded-lg text-white ${
                                                                    unit === 'meters'
                                                                        ? 'bg-accent'
                                                                        : 'hover:bg-accent hover:text-primary'
                                                                }`}
                                                                onClick={() => setUnit('meters')}
                                                            >
                                                                Meters
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                className={`px-4 py-1 rounded-lg text-white ${
                                                                    unit === 'feet'
                                                                        ? 'bg-accent'
                                                                        : 'hover:bg-accent hover:text-primary'
                                                                }`}
                                                                onClick={() => setUnit('feet')}
                                                            >
                                                                Feet
                                                            </Button>
                                                            <Button
                                                                variant="ghost"
                                                                className={`px-4 py-1 rounded-lg text-white ${
                                                                    unit === 'smoots'
                                                                        ? 'bg-accent'
                                                                        : 'hover:bg-accent hover:text-primary'
                                                                }`}
                                                                onClick={() => setUnit('smoots')}
                                                            >
                                                                Smoots
                                                            </Button>
                                                        </div>
                                                    </span>
                                                    <span className="block w-full h-[3px] bg-[#F2C063] align-middle m "></span>

                                                    <ScrollArea className="h-[230px] w-full bg-card rounded-md mt-2">
                                                        <ul className="space-y-2 p-2">
                                                            {direction.map(
                                                                (
                                                                    [
                                                                        instructionText,
                                                                        distance,
                                                                        extra,
                                                                    ],
                                                                    index
                                                                ) => {
                                                                    const instructionWords =
                                                                        instructionText.split(' ');
                                                                    let stepInstruction =
                                                                        instructionWords[0];
                                                                    if (
                                                                        instructionWords.length > 1
                                                                    ) {
                                                                        stepInstruction =
                                                                            instructionWords[0] +
                                                                            instructionWords[1];
                                                                    }
                                                                    console.log(instructionText);
                                                                    let icon;
                                                                    switch (stepInstruction) {
                                                                        case 'Moveforward':
                                                                            icon = (
                                                                                <IconArrowUp className="h-6 w-6" />
                                                                            );
                                                                            break;
                                                                        case 'Turnright':
                                                                            icon = (
                                                                                <IconCornerUpRight className="h-6 w-6" />
                                                                            );
                                                                            break;
                                                                        case 'Turnleft':
                                                                            icon = (
                                                                                <IconCornerUpLeft className="h-6 w-6" />
                                                                            );
                                                                            break;
                                                                        case 'Turnbehind':
                                                                            icon = (
                                                                                <IconArrowDown className="h-6 w-6" />
                                                                            );
                                                                            break;
                                                                        case 'Usethe':
                                                                            icon = (
                                                                                <IconElevator className="h-6 w-6" />
                                                                            );
                                                                            break;
                                                                        case 'Destination':
                                                                            icon = (
                                                                                <IconMapPin className="h-6 w-6" />
                                                                            );
                                                                            break;
                                                                        default:
                                                                            console.log(
                                                                                stepInstruction
                                                                            );
                                                                            icon = (
                                                                                <IconQuestionMark className="h-6 w-6" />
                                                                            );
                                                                    }

                                                                    return (
                                                                        <li
                                                                            key={index}
                                                                            ref={(el) => {
                                                                                if (
                                                                                    index ===
                                                                                        step &&
                                                                                    el
                                                                                ) {
                                                                                    const container =
                                                                                        el.closest(
                                                                                            '.scroll-area-viewport'
                                                                                        ) ||
                                                                                        el
                                                                                            .parentElement
                                                                                            ?.parentElement;
                                                                                    if (container) {
                                                                                        const offsetTop =
                                                                                            el.offsetTop -
                                                                                            container.clientHeight /
                                                                                                2 +
                                                                                            el.clientHeight /
                                                                                                2;
                                                                                        container.scrollTo(
                                                                                            {
                                                                                                top: offsetTop,
                                                                                                behavior:
                                                                                                    'smooth',
                                                                                            }
                                                                                        );
                                                                                    }
                                                                                }
                                                                            }}
                                                                            onClick={() =>
                                                                                setStep(index)
                                                                            }
                                                                            className={`flex items-center space-x-2 p-2 cursor-pointer rounded-lg ${
                                                                                index === step
                                                                                    ? 'bg-accent text-black font-bold'
                                                                                    : 'text-black hover:bg-accent'
                                                                            }`}
                                                                        >
                                                                            {icon}
                                                                            <span>
                                                                                {instructionText}{' '}
                                                                                {instructionText ===
                                                                                'Usethe'
                                                                                    ? ''
                                                                                    : `${convert(distance)} ${unit}`}
                                                                            </span>
                                                                        </li>
                                                                    );
                                                                }
                                                            )}
                                                        </ul>
                                                    </ScrollArea>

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
                                                            }}
                                                        >
                                                            Next
                                                        </Button>
                                                    </div>

                                                    <div className="flex flex-row items-center justify-end pt-4">
                                                        <div
                                                            className={`rounded-full p-3 border-[#F2C063] border-2 hover:bg-primary cursor-pointer hover:brightness-95 transition
                      `}
                                                            onClick={() => {
                                                                textToSpeech(
                                                                    direction[step][0] +
                                                                        direction[step][1] +
                                                                        unit
                                                                );
                                                            }}
                                                        >
                                                            <IconVolume className="h-5 w-5 text-accent"></IconVolume>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        );
                                    }

                                    export default Directions;
                                    icon = <IconArrowDown className="h-6 w-6" />;
                                    break;
                                case 'Usethe':
                                    icon = <IconElevator className="h-6 w-6" />;
                                    break;
                                case 'Destination':
                                    icon = <IconMapPin className="h-6 w-6" />;
                                    break;
                                default:
                                    console.log(stepInstruction);
                                    icon = <IconQuestionMark className="h-6 w-6" />;
                            }

                            return (
                                <li
                                    key={index}
                                    ref={(el) => {
                                        if (index === step && el) {
                                            const container =
                                                el.closest('.scroll-area-viewport') ||
                                                el.parentElement?.parentElement;
                                            if (container) {
                                                const offsetTop =
                                                    el.offsetTop -
                                                    container.clientHeight / 2 +
                                                    el.clientHeight / 2;
                                                container.scrollTo({
                                                    top: offsetTop,
                                                    behavior: 'smooth',
                                                });
                                            }
                                        }
                                    }}
                                    onClick={() => setStep(index)}
                                    className={`flex items-center space-x-2 p-2 cursor-pointer rounded-lg ${
                                        index === step
                                            ? 'bg-accent text-black font-bold'
                                            : 'text-black hover:bg-accent'
                                    }`}
                                >
                                    {icon}
                                    <span>
                                        {instructionText}{' '}
                                        {instructionText === 'Usethe'
                                            ? ''
                                            : `${convert(distance)} ${unit}`}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </ScrollArea>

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
                        }}
                    >
                        Next
                    </Button>
                </div>

                <div className="flex flex-row items-center justify-end pt-4">
                    <div
                        className={`rounded-full p-3 border-[#F2C063] border-2 hover:bg-primary cursor-pointer hover:brightness-95 transition
                      `}
                        onClick={() => {
                            textToSpeech(direction[step][0] + direction[step][1] + unit);
                        }}
                    >
                        <IconVolume className="h-5 w-5 text-accent"></IconVolume>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export default Directions;
