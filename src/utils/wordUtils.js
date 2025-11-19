import vocabulary from '../data/vocabulary.json';
import { differenceInDays, startOfDay } from 'date-fns';

// Base date for rotation (e.g., Jan 1, 2024)
const BASE_DATE = new Date('2024-01-01');

export const getLevels = () => {
    // Extract all unique levels from the vocabulary list
    const allLevels = new Set();
    vocabulary.forEach(word => {
        if (word.levels && Array.isArray(word.levels)) {
            word.levels.forEach(level => allLevels.add(level));
        }
    });
    // Return sorted levels, maybe putting Elementary first if present
    return Array.from(allLevels).sort();
};

export const getWordForDate = (level, date = new Date()) => {
    // Filter words that contain the requested level
    const words = vocabulary.filter(word =>
        word.levels && word.levels.includes(level)
    );

    if (!words || words.length === 0) {
        return null;
    }

    // Calculate days since base date to get a consistent index
    const daysDiff = differenceInDays(startOfDay(date), startOfDay(BASE_DATE));

    // Use modulo to rotate through the words
    const index = Math.abs(daysDiff) % words.length;

    return words[index];
};
