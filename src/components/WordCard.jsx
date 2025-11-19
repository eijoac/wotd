import React from 'react';
import { Play, Lightbulb } from 'lucide-react';
import { format } from 'date-fns';

const WordCard = ({ wordData }) => {
    if (!wordData) return null;

    const {
        word,
        partOfSpeech,
        pronunciation,
        definition,
        examples,
        synonyms,
        antonyms,
        etymology,
        mnemonic
    } = wordData;

    const today = format(new Date(), 'MMM d, yyyy');

    return (
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="p-6 sm:p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-2">
                    <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
                        {word}
                    </h2>
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider rounded-full">
                        {partOfSpeech}
                    </span>
                </div>

                {/* Meta & Audio */}
                <div className="flex items-center justify-between mb-6">
                    <span className="text-gray-500 font-medium">{today}</span>
                    <div className="flex gap-2">
                        <button
                            onClick={() => pronunciation?.us && new Audio(pronunciation.us).play()}
                            disabled={!pronunciation?.us}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${pronunciation?.us
                                ? 'bg-gray-900 text-white hover:bg-gray-800'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            <Play size={12} fill="currentColor" /> US
                        </button>
                        <button
                            onClick={() => pronunciation?.uk && new Audio(pronunciation.uk).play()}
                            disabled={!pronunciation?.uk}
                            className={`flex items-center gap-1.5 px-3 py-1.5 border rounded-full text-xs font-bold transition-colors ${pronunciation?.uk
                                ? 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                : 'bg-gray-50 border-gray-200 text-gray-400 cursor-not-allowed'
                                }`}
                        >
                            <Play size={12} fill="currentColor" /> UK
                        </button>
                    </div>
                </div>

                {/* IPA */}
                <div className="mb-6">
                    <span className="text-gray-500 font-mono text-lg">
                        IPA: {pronunciation?.ipa}
                    </span>
                </div>
                {/* Definition */}
                <div className="mb-8">
                    <p className="text-xl text-gray-800 leading-relaxed font-medium">
                        {definition}
                    </p>
                </div>

                <hr className="border-gray-100 mb-8" />

                {/* Examples */}
                <div className="mb-8">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Examples</h3>
                    <ul className="space-y-3">
                        {examples.map((ex, idx) => (
                            <li key={idx} className="flex gap-3 text-gray-700 leading-relaxed">
                                <span className="text-indigo-400">•</span>
                                {ex}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Synonyms, Antonyms & Etymology */}
                <div className="space-y-4 mb-8 text-sm text-gray-600">
                    <div>
                        <span className="font-bold text-gray-900">Synonyms: </span>
                        {synonyms.join('; ')}
                    </div>
                    {antonyms && antonyms.length > 0 && (
                        <div>
                            <span className="font-bold text-gray-900">Antonyms: </span>
                            {antonyms.join('; ')}
                        </div>
                    )}
                    <div>
                        <span className="font-bold text-gray-900">Etymology: </span>
                        {etymology}
                    </div>
                </div>

                {/* Mnemonic */}
                {mnemonic && (
                    <div className="bg-gray-50 rounded-2xl p-5 flex gap-4 items-start">
                        <div className="mt-1 p-2 bg-white rounded-full shadow-sm text-indigo-600 shrink-0">
                            <Lightbulb size={18} />
                        </div>
                        <div>
                            <p className="text-gray-800 font-medium leading-relaxed">
                                {mnemonic}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WordCard;
