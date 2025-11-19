# Word of the Day App Implementation Plan

## Goal Description
Build a "Word of the Day" web application with a premium, clean UI. The app will display a daily word with rich details (pronunciation, definition, examples, etymology, mnemonics) and allow users to select their vocabulary proficiency level (Elementary to GRE/LSAT).

## User Review Required
> [!IMPORTANT]
> **Data Source Strategy**: I recommend **generating a curated local database** (JSON file) rather than relying solely on a third-party API.
> 
> **Why?**
> 1. **Level Filtering**: APIs rarely categorize words by "SAT" or "Elementary" accurately. We can generate high-quality lists for each level.
> 2. **Rich Data**: Fields like "Mnemonic" and specific "Etymology" tailored for learning are often missing from free dictionary APIs.
> 3. **Reliability**: The app will work offline and load instantly.
>
> *We can use an LLM to generate a seed database of ~50-100 words per category to start.*

## Proposed Changes

### Project Setup
- Initialize **Vite + React**.
- Use **Vanilla CSS** with modern features (Variables, Flexbox/Grid) for a custom, premium look (Glassmorphism, clean typography).
- Font: Inter or similar sans-serif for a modern feel.

### Data Layer
#### [NEW] `src/data/vocabulary.json`
- **Structure**: A flat list of word objects. This is better than a nested structure because it allows for easier filtering (e.g., getting all words, or words that belong to multiple levels) and is more scalable.
  ```json
  [
    {
      "id": "unique_id",
      "word": "serendipity",
      "levels": ["SAT", "GRE"], // Array allows a word to be in multiple categories
      "partOfSpeech": "noun",
      "pronunciation": { "us": "/.../", "uk": "/.../" },
      "definition": "...",
      "examples": ["..."],
      "synonyms": ["..."],
      "etymology": "...",
      "mnemonic": "..."
    },
    ...
  ]
  ```

### Architecture
- **Static Site**: The app will be a **Client-Side Single Page Application (SPA)**.
- **No Backend Required**: All data is loaded from the local JSON file. The "Daily Word" logic is calculated in the browser based on the current date.

### Deployment
- **Platform**: Recommended **Vercel** or **Netlify** for free, zero-config hosting.
- **Method**: Connect a GitHub repository, and these platforms will automatically build and deploy the site.
- **Build Command**: `npm run build` (standard Vite build).

### Components
#### [NEW] `src/components/WordCard.jsx`
- Main display component matching the provided screenshot.
- Sections for Header (Word, Type), Audio/IPA, Definition, Examples, Synonyms, Etymology, and Mnemonic.

#### [NEW] `src/components/LevelSelector.jsx`
- A settings modal or dropdown to switch between levels (Elementary, Junior High, Senior High, SAT, LSAT, GRE).
- Persist selection in `localStorage`.

### Logic
- **Daily Word Logic**: `(DateHash + LevelOffset) % LevelWordCount` to consistently pick a word for the day per level.

## Verification Plan
### Automated Tests
- Verify data loading for each level.
- Test "Daily Word" algorithm consistency.

### Manual Verification
- Visual check against the provided screenshot.
- Verify changing levels updates the displayed word.
