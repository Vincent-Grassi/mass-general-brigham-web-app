'use client';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SpeechToText from '@/components/SpeechToText.tsx';
import { useSpeechText } from '@/components/contexts/context.ts';
import { pageRoutes } from '@/routes/PageRoutes.tsx';
import { Camera } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog.tsx';
import { ASLButton } from '@/components/ASLButton.tsx';

interface Route {
    path: string;
    title: string;
    content: string;
}

export default function SearchBar() {
    const navigate = useNavigate();
    const textContext = useSpeechText();
    const [searchResults, setSearchResults] = useState<Route[]>([]);
    const [isDialogOpen, setDialogOpen] = useState(false);

    const routes: Route[] = pageRoutes.map((r) => ({
        path: r.path,
        title: r.Title,
        content: r.tags.join(' '),
    }));

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const term = e.target.value;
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
        if (!textContext.text) {
            setSearchResults([]);
            return;
        }
        const results = routes.filter(
            (r) =>
                r.title.toLowerCase().includes(textContext.text.toLowerCase()) ||
                r.content.toLowerCase().includes(textContext.text.toLowerCase())
        );
        setSearchResults(results);

        if (results.length === 1) {
            navigate(results[0].path);
            textContext.setText("");
        }
    }, [textContext.text, navigate]);

    return (
        <div className="relative flex">
            {/* search and mic*/}
            <div className="bg-[#F2F2F2] flex items-center px-5 py-3 rounded-md border-2 border-white overflow-hidden">
                <input
                    type="text"
                    placeholder="Search the Website"
                    className="w-full outline-none bg-transparent text-[#122140] text-sm"
                    value={textContext.text}
                    onChange={handleSearchChange}
                />
                <SpeechToText />
                {/*stub for now*/}
                <ASLButton />
            </div>

            {/* geneating searhc results */}
            {searchResults.length > 0 ? (
                <div
                    className="
            absolute
            z-50
            top-full mt-1       /* place it just below the input */
            left-0
            w-full
            max-h-60           /* cap height & scroll */
            overflow-y-auto
            bg-white
            shadow-lg
            rounded-md
          "
                >
                    {searchResults.map((r, i) => (
                        <div
                            key={i}
                            className="p-3 bg-white shadow-sm rounded-md cursor-pointer hover:bg-gray-50"
                            onClick={() => navigate(r.path)}
                        >
                            <h3 className="font-bold">{r.title}</h3>
                        </div>
                    ))}
                </div>
            ) : (
                textContext.text && <div className="mt-4 text-gray-500">No results found.</div>
            )}

            <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger />
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Stub for Kaito ASL Stuff</DialogTitle>
                    </DialogHeader>
                    <DialogFooter>
                        <button onClick={() => setDialogOpen(false)} className="btn">
                            Close
                        </button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
