import React, { useEffect, useState } from 'react';
import SpeechToText from '@/components/SpeechToText.tsx';
import { useSpeechText } from '@/components/contexts/context.ts';

interface Route {
    path: string;
    title: string;
    content: string;
}

const SearchBar = () => {
    // const [searchTerm, setSearchTerm] = useState<string>('');
    const textContext = useSpeechText();
    const [searchResults, setSearchResults] = useState<Route[]>([]);

    const routes: Route[] = [
        { path: '/home', title: 'Home Page', content: 'Welcome to the home page!' },
        { path: '/about-us', title: 'About Us', content: 'Learn about our company' },
        {
            path: '/service-request',
            title: 'Our Services',
            content: 'We offer a variety of services',
        },
        { path: '/directory', title: 'Contact Us', content: 'Get in touch with us here' },
    ];

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const term = e.target.value;
        // setSearchTerm(term);
        textContext.setText(term);
        setSearchResults(
            routes.filter(
                (r) =>
                    r.title.toLowerCase().includes(textContext.text.toLowerCase()) ||
                    r.content.toLowerCase().includes(textContext.text.toLowerCase())
            )
        );
    };

    useEffect(() => {
        if (textContext.text) {
            setSearchResults(
                routes.filter(
                    (r) =>
                        r.title.toLowerCase().includes(textContext.text.toLowerCase()) ||
                        r.content.toLowerCase().includes(textContext.text.toLowerCase())
                )
            );
        }
    }, [textContext.text]);

    return (
        <div className="max-w-md mx-auto">
            <div className="bg-[#F2F2F2] flex items-center px-5 py-3 rounded-md border-2 border-white overflow-hidden">
                {/* search icon */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 192.904 192.904"
                    width="16"
                    className="fill-[#122140] mr-3 rotate-90 flex-shrink-0"
                >
                    <path d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z" />
                </svg>

                {/* text input */}
                <input
                    type="text"
                    placeholder="Search the Website"
                    className="w-full outline-none bg-transparent text-[#122140] text-sm"
                    value={textContext.text}
                    onChange={handleSearchChange}
                />

                {/* mic button */}
                {/*<button*/}
                {/*    type="button"*/}
                {/*    onClick={startVoiceRecognition}*/}
                {/*    className="ml-3 p-1 rounded-full hover:bg-gray-200"*/}
                {/*    aria-label="Start voice search"*/}
                {/*>*/}
                {/*    <Mic className="w-5 h-5 text-[#122140]" />*/}
                {/*</button>*/}
                <SpeechToText />
            </div>

            {/* results from searh */}
            {searchResults.length > 0 ? (
                <div className="mt-4">
                    {searchResults.map((r, i) => (
                        <div key={i} className="p-3 bg-white shadow-sm mb-2 rounded-md">
                            <h3 className="font-bold">{r.title}</h3>
                            <p>{r.content}</p>
                            <a href={r.path} className="text-blue-600 underline">
                                Go to Page
                            </a>
                        </div>
                    ))}
                </div>
            ) : (
                textContext.text && <div className="mt-4 text-gray-500">No results found.</div>
            )}
        </div>
    );
};

export default SearchBar;
