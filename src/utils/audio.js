export const playDevanagariAudio = (text) => {
    if (!('speechSynthesis' in window)) {
        console.warn('Text-to-speech not supported.');
        return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // We try to find a Hindi voice first
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find(voice => voice.lang.includes('hi-IN') || voice.lang.includes('hi'));
    
    if (hindiVoice) {
        utterance.voice = hindiVoice;
    }
    
    // Devanagari is recognized natively by many engines anyway, 
    // but forcing 'hi-IN' improves the accent significantly.
    utterance.lang = 'hi-IN';
    utterance.rate = 0.8; // Slightly slower for learning
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
};
