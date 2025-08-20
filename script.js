const text = document.getElementById("textToConvert");
const convertBtn = document.getElementById("convertBtn");
const voiceSelect = document.getElementById("voiceSelect");
const rateRange = document.getElementById("rateRange");
const rateValue = document.getElementById("rateValue");
const pitchRange = document.getElementById("pitchRange");
const pitchValue = document.getElementById("pitchValue");
const error = document.querySelector('.error-para');

let voices = [];

// Populate voices list
function populateVoices() {
    voices = speechSynthesis.getVoices();
    voiceSelect.innerHTML = "";

    voices.forEach((voice, i) => {
        const option = document.createElement("option");
        option.value = i;
        option.textContent = `${voice.name} (${voice.lang})`;
        voiceSelect.appendChild(option);
    });
}
speechSynthesis.onvoiceschanged = populateVoices;

// Update display values for sliders
rateRange.addEventListener("input", () => {
    rateValue.textContent = rateRange.value;
});
pitchRange.addEventListener("input", () => {
    pitchValue.textContent = pitchRange.value;
});

// Play converted sound
convertBtn.addEventListener('click', function () {
    const enteredText = text.value.trim();

    if (!enteredText) {
        error.textContent = "Nothing to Convert! Enter text in the text area.";
        return;
    }

    error.textContent = "";

    const utterance = new SpeechSynthesisUtterance(enteredText);
    utterance.voice = voices[voiceSelect.value] || voices[0];
    utterance.rate = parseFloat(rateRange.value);
    utterance.pitch = parseFloat(pitchRange.value);

    speechSynthesis.cancel(); // Stop any ongoing speech
    speechSynthesis.speak(utterance);

    convertBtn.textContent = "Sound is Playing...";
    utterance.onend = () => {
        convertBtn.textContent = "Play Converted Sound";
    };
});
