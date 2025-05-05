import { useEffect, useState, useRef } from 'react';
import { useSpeechText } from '@/components/contexts/context.ts';

export default function ASLReader({
    text,
    setText,
    cameraOpen,
}: {
    text: string;
    setText: React.Dispatch<React.SetStateAction<string>>;
    cameraOpen: boolean;
}) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [sign, setSign] = useState<string>('');
    const lastSign = useRef<string>('');
    const textContext = useSpeechText();
    const waiting = useRef<boolean>(false);
    useEffect(() => {
        let stream: MediaStream | null = null;
        let interval: NodeJS.Timeout;

        const startCamera = async () => {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                interval = setInterval(captureSend, 500);
            } catch (error) {
                console.error('Error accessing webcam:', error);
                alert('Camera not accesable');
            }
        };

        if (cameraOpen) {
            startCamera();
        }

        return () => {
            if (stream) {
                stream.getTracks().forEach((track) => track.stop());
            }
            if (interval) {
                clearInterval(interval);
            }
            if (videoRef.current) {
                videoRef.current.srcObject = null;
            }
        };
    }, [cameraOpen]);

    const captureSend = async () => {
        const canvas = canvasRef.current;
        const video = videoRef.current;
        if (!canvas || !video) {
            return;
        }

        const ctx = canvas.getContext('2d');
        ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
        const base = canvas.toDataURL('image/jpeg').split(',')[1];

        try {
            // http://localhost:5000/predict

            const response = await fetch(`https://asl-cv.onrender.com/predict`, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ image: base }),
            });
            const sign = await response.json();
            if (sign !== lastSign.current) {
                lastSign.current = sign;
                setSign(sign.sign);
            }
            // const now = Date.now();
            if (!waiting.current && sign.open) {
                setText((prev) => prev + sign.sign.toLowerCase());
                waiting.current = true;
                setTimeout(() => {
                    waiting.current = false;
                }, 1000);
            }
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            console.log(e);
            if (e.key === ' ') {
                setText(text + sign.toLowerCase());
                console.log('spaced pressed');
            }
            if (e.key === 'Backspace') {
                console.log('Deleting');
                setText(text.slice(0, -1));
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [text, sign, textContext]);
    return (
        <div>
            <div className="border-5 border-accent rounded-lg shadow-lg mx-auto">
                <video ref={videoRef} autoPlay width={800} />
                <canvas ref={canvasRef} width={800} height={640} style={{ display: 'none' }} />
            </div>
            <div className="flex justify-evenly text-center text-sm">
                <div className="flex gap-1 min-w-[160px]">
                    <span>Detected:</span>{' '}
                    <span className="font-semibold break-all">{sign.toLowerCase()}</span>
                </div>
                <div className="flex gap-1 min-w-[160px]">
                    <span>Text: </span> <span className="font-semibold break-all">{text}</span>
                </div>
            </div>
            <p className="justify-start">
                <kbd className="px-1 bg-accent rounded p-1 mr-1"> Space </kbd> or open hand to
                Confirm Letter
                <br />
                <kbd className="px-1 bg-accent rounded p-1 mr-1"> Backspace </kbd> to Delete
            </p>
        </div>
    );
}
