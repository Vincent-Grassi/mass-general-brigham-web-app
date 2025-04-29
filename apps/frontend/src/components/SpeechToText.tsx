import { useEffect, useRef, useState } from 'react';
import { Mic } from 'lucide-react';
import { useSpeechText } from './contexts/context';
export default function SpeechToText() {
    if (!('webkitSpeechRecognition' in window)) {
        alert('Speech Recognition was not supported');
    }

    const [listening, setListening] = useState(false);
    const speechContext = useSpeechText();
    const recognitionReference = useRef<SpeechRecognition | null>(null);
    const liveText = useRef('');

    useEffect(() => {
        const recCheck = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!recCheck) {
            console.error('Speech Recognition was not supported');
            return;
        }

        const recognition = new recCheck();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-us';

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            let finalScript = '';
            let script = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const result = event.results[i];
                if (result.isFinal) {
                    finalScript += result[0].transcript + ' ';
                } else {
                    script += result[0].transcript;
                }
            }

            if (finalScript) {
                liveText.current += finalScript;
                speechContext.setText(liveText.current);
            } else {
                speechContext.setText(liveText.current + script);
            }
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
            console.error('Speech recognition error', event);
        };

        recognitionReference.current = recognition;
    }, []);

    function listen() {
        speechContext.setText('');
        liveText.current = '';
        recognitionReference.current?.start();
        setListening(true);
    }

    function stopListening() {
        recognitionReference.current?.stop();
        setListening(false);
    }

    return (
        <>
            <div
                className={`rounded-full p-3  border-[#033F73] border-2 hover:bg-[#033F73] cursor-pointer hover:brightness-95 transition ${listening ? 'bg-[#033F73]' : ''}`}
                onClick={listening ? stopListening : listen}
            >
                <Mic className="h-7 w-7 text-[#F2C063]" />
            </div>
            <p style={{ marginTop: '20px', fontSize: '1.2em' }}>
                <strong>Transcript:</strong> {speechContext.text}
            </p>
        </>
    );
}
