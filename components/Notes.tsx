import React, { useState, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const Notes: React.FC = () => {
    const [notes, setNotes] = useLocalStorage<string>('userNotes', '');
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        if (isSaved) {
            const timer = setTimeout(() => setIsSaved(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [isSaved]);

    const handleSave = () => {
        // useLocalStorage hook saves on change, this is for user feedback
        setIsSaved(true);
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-teal-300">My Notes</h1>
            <p className="text-gray-300">A simple place to write down questions for your next doctor's appointment or any thoughts you have.</p>

            <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700">
                <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={15}
                    className="w-full p-3 bg-slate-700 border border-slate-600 text-gray-200 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm placeholder:text-gray-400"
                    placeholder="Start typing here..."
                />
                <div className="mt-4 flex justify-end items-center">
                    {isSaved && <span className="text-green-400 text-sm mr-4">Notes saved!</span>}
                    <button 
                        onClick={handleSave}
                        className="bg-teal-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-teal-700 transition-colors"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Notes;