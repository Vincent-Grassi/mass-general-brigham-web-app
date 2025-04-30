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
        <button
            type="button"
            onClick={listening ? stopListening : listen}
            className="ml-3 p-1 rounded-full hover:bg-gray-200"
            aria-label="Start voice search"
        >
            <Mic className="w-5 h-5 text-[#122140]" />
        </button>
    );
}
