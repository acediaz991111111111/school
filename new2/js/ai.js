// Simple AI Guide for landing page (improve with more complex logic as needed)
const aiText = document.getElementById('ai-text');
const aiSubtitle = document.getElementById('ai-subtitle');

function startVoiceInput() {
  // Use Web Speech API for voice input
  if (!('webkitSpeechRecognition' in window)) {
    aiSubtitle.innerText = "Voice input not supported in your browser.";
    aiSubtitle.classList.remove('hidden');
    return;
  }
  const recognition = new webkitSpeechRecognition();
  recognition.lang = 'en-US';
  recognition.start();
  aiText.innerText = "Listening...";
  recognition.onresult = function(event) {
    const result = event.results[0][0].transcript;
    aiSubtitle.innerText = "You said: " + result;
    aiSubtitle.classList.remove('hidden');
    // Simple logic, redirect based on response
    if (result.toLowerCase().includes('blind')) {
      aiText.innerText = "Redirecting to registration. Please answer questions by voice.";
      setTimeout(() => { window.location.href = 'register.html?access=blind'; }, 2000);
    } else if (result.toLowerCase().includes('mute') || result.toLowerCase().includes('deaf')) {
      aiText.innerText = "Redirecting to registration. You will be guided with subtitles.";
      setTimeout(() => { window.location.href = 'register.html?access=muteordeaf'; }, 2000);
    } else {
      aiText.innerText = "Sorry, I didn't understand. Please try again.";
    }
  }
  recognition.onerror = function() {
    aiText.innerText = "Could not capture your voice. Please try again.";
  }
}