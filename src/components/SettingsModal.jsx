import React from 'react';
import { X, Check } from 'lucide-react';
import { getLevels } from '../utils/wordUtils';

const SettingsModal = ({ isOpen, onClose, currentLevel, onLevelChange }) => {
    if (!isOpen) return null;

    const levels = getLevels();

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900">Select Level</h2>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-2">
                    {levels.map((level) => (
                        <button
                            key={level}
                            onClick={() => {
                                onLevelChange(level);
                                onClose();
                            }}
                            className={`w-full flex items-center justify-between p-4 rounded-xl transition-all duration-200 ${currentLevel === level
                                    ? 'bg-indigo-50 text-indigo-700'
                                    : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <span className="font-medium text-lg">{level}</span>
                            {currentLevel === level && (
                                <Check size={20} className="text-indigo-600" />
                            )}
                        </button>
                    ))}
                </div>

                <div className="p-6 bg-gray-50 text-center text-sm text-gray-500">
                    Choose a difficulty level to update your daily word.
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
