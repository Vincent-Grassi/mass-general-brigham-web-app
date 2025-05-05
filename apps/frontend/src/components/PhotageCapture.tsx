import { useEffect, useState, useRef } from 'react';
import { useSpeechText } from '@/components/contexts/context.ts';
export default function ASLReader() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [sign, setSign] = useState<string>('');
    const lastSign = useRef<string>('');

    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        });

        const interval = setInterval(captureSend, 500);
        return () => clearInterval(interval);
    }, []);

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
            // const response = await fetch(`https://asl-cv.onrender.com/predict`, {
            //     method: 'POST',
            //     headers: { 'content-type': 'application/json' },
            //     body: JSON.stringify({ image: base }),
            // });
            // console.log('sending capture');
            // http://localhost:5000/predict

            const response = await fetch(`https://asl-cv.onrender.com/predict`, {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ image: base }),
            });
            const sign = await response.json();

            // console.log('Got sign', sign, sign.sign);

            if (sign !== lastSign.current) {
                lastSign.current = sign;
                setSign(sign.sign);
            }
        } catch (err) {
            console.error(err);
        }
    };
    return (
        <div>
            <div className="border-5 border-accent rounded-lg">
                <video ref={videoRef} autoPlay width={300} />
                <canvas ref={canvasRef} width={800} height={800} style={{ display: 'none' }} />
            </div>
            <p>Detected: {sign}</p>
        </div>
    );
}
