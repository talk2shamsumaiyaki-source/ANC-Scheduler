import React, { useState } from 'react';
import { FIRST_AID_SYMPTOMS } from '../constants';
import type { Symptom } from '../types';
import { getAISuggestions } from '../services/geminiService';
import SparklesIcon from './icons/SparklesIcon';

const FirstAid: React.FC = () => {
    const [selectedSymptom, setSelectedSymptom] = useState<Symptom | null>(null);
    const [customSymptom, setCustomSymptom] = useState('');
    
    const [aiSuggestions, setAiSuggestions] = useState<string>('');
    const [aiSuggestionFor, setAiSuggestionFor] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSymptomSelect = (symptom: Symptom) => {
        setSelectedSymptom(symptom);
        setCustomSymptom('');
    };

    const fetchAiSuggestions = async (symptomName: string) => {
        if (!symptomName) return;
        setIsLoading(true);
        setError(null);
        setAiSuggestions('');
        setAiSuggestionFor(symptomName);
        try {
            const suggestions = await getAISuggestions(symptomName);
            setAiSuggestions(suggestions);
        } catch (err) {
            setError("Could not get AI suggestions. Ensure your API key is set up correctly.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCustomSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!customSymptom.trim()) return;
        setSelectedSymptom(null);
        fetchAiSuggestions(customSymptom.trim());
    };

    const isApiConfigured = !!process.env.API_KEY;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-teal-300">First Aid Helper</h1>
            <p className="text-gray-300">Select a symptom to see common comfort suggestions. This is not medical advice. Always consult your doctor.</p>
            
            <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700">
                <h2 className="font-semibold text-teal-400 mb-3">Common Symptoms</h2>
                <div className="flex flex-wrap gap-3">
                    {FIRST_AID_SYMPTOMS.map((symptom) => (
                        <button 
                            key={symptom.name} 
                            onClick={() => handleSymptomSelect(symptom)}
                            className={`py-2 px-4 rounded-full text-sm font-medium transition-colors ${
                                selectedSymptom?.name === symptom.name 
                                ? 'bg-teal-500 text-slate-900' 
                                : 'bg-slate-700 text-gray-200 hover:bg-slate-600'
                            }`}
                        >
                            {symptom.name}
                        </button>
                    ))}
                </div>
            </div>

            {isApiConfigured && (
                <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700">
                    <h2 className="font-semibold text-teal-400 mb-3">Or, get AI suggestions for another symptom</h2>
                    <form onSubmit={handleCustomSubmit} className="flex flex-col sm:flex-row gap-3">
                        <input
                            type="text"
                            value={customSymptom}
                            onChange={(e) => setCustomSymptom(e.target.value)}
                            placeholder="e.g., Leg cramps or strange cravings"
                            className="flex-grow bg-slate-700 border border-slate-600 text-gray-200 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500 sm:text-sm p-2 placeholder:text-gray-400"
                        />
                        <button
                            type="submit"
                            disabled={isLoading || !customSymptom.trim()}
                            className="flex items-center justify-center bg-pink-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-pink-700 transition-colors disabled:bg-pink-400 disabled:cursor-not-allowed"
                        >
                            <SparklesIcon className="w-5 h-5 mr-2" />
                            {isLoading && aiSuggestionFor === customSymptom.trim() ? 'Thinking...' : 'Get Suggestions'}
                        </button>
                    </form>
                </div>
            )}

            {selectedSymptom && (
                <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700 animate-fade-in">
                    <h3 className="text-xl font-bold text-teal-300 mb-3">{selectedSymptom.name}</h3>
                    <ul className="space-y-2 list-disc list-inside text-gray-300">
                        {selectedSymptom.suggestions.map((tip, index) => (
                            <li key={index}>{tip}</li>
                        ))}
                    </ul>
                    
                    {isApiConfigured && (
                        <div className="mt-6 pt-4 border-t border-slate-700">
                             <button 
                                onClick={() => fetchAiSuggestions(selectedSymptom.name)}
                                disabled={isLoading}
                                className="w-full flex items-center justify-center bg-pink-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-pink-700 transition-colors disabled:bg-pink-400"
                            >
                                <SparklesIcon className="w-5 h-5 mr-2" />
                                {isLoading && aiSuggestionFor === selectedSymptom.name ? 'Thinking...' : 'Get More AI Suggestions'}
                            </button>
                        </div>
                    )}
                </div>
            )}

            {aiSuggestionFor && (
                 <div className="bg-slate-800 p-4 rounded-xl shadow-md border border-slate-700 animate-fade-in">
                    <h3 className="font-bold text-teal-300 mb-3 text-xl">AI Suggestions for "{aiSuggestionFor}"</h3>
                    {isLoading && <p className="text-gray-400">Fetching suggestions...</p>}
                    {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                    {aiSuggestions && (
                         <div className="mt-4 p-4 bg-slate-700/50 rounded-lg">
                            <div className="prose prose-sm text-gray-300 prose-li:marker:text-teal-400" dangerouslySetInnerHTML={{ __html: aiSuggestions.replace(/\*/g, '').replace(/\n/g, '<br/>') }}></div>
                         </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default FirstAid;