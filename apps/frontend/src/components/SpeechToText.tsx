import { useEffect, useRef, useState } from 'react';
export default function SpeechToText() {
    if (!('webkitSpeechRecognition' in window)) {
        alert('Speech Recognition was not supported');
    }

    const [listening, setListening] = useState(false);
    const [text, setText] = useState('');
    const recognitionReference = useRef<SpeechRecognition | null>(null);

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
            let script = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                const result = event.results[i];
                if (result.isFinal) {
                    setText(text + result[0].transcript + ' ');
                } else {
                    script += result[0].transcript;
                    setText(script);
                }
            }
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
            console.error('Speech recognition error', event);
        };

        recognitionReference.current = recognition;
    }, []);

    function listen() {
        recognitionReference.current?.start();
        setListening(true);
    }

    function stopListening() {
        recognitionReference.current?.stop();
        setListening(false);
    }

    return (
        <div style={{ padding: '20px' }}>
            <h1>Voice Recognition Demo </h1>
            <button onClick={listening ? stopListening : listen}>
                {listening ? 'Stop Listening' : 'Start Listening'}
            </button>
            <p style={{ marginTop: '20px', fontSize: '1.2em' }}>
                <strong>Transcript:</strong> {text}
            </p>
        </div>
    );
}
