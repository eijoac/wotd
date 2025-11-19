import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import WordCard from './components/WordCard';
import SettingsModal from './components/SettingsModal';
import { getWordForDate } from './utils/wordUtils';

function App() {
  const [level, setLevel] = useState(() => {
    return localStorage.getItem('wotd-level') || 'SAT';
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [wordData, setWordData] = useState(null);

  useEffect(() => {
    const data = getWordForDate(level);
    setWordData(data);
    localStorage.setItem('wotd-level', level);
  }, [level]);

  return (
    <Layout
      currentLevel={level}
      onOpenSettings={() => setIsSettingsOpen(true)}
    >
      <WordCard wordData={wordData} />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentLevel={level}
        onLevelChange={setLevel}
      />
    </Layout>
  );
}

export default App;
