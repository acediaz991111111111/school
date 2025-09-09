// Camera access
const video = document.getElementById("camera");
if (video) {
  navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => { video.srcObject = stream; })
    .catch(() => { document.getElementById("scan-result").innerText = "Camera access denied."; });
}

function startScan() {
  // Placeholder: implement OCR via Tesseract.js or similar later
  document.getElementById("scan-result").innerText = "Scanning prescription... (feature demo)";
}

// Alarm
let alarmTimeout;
function setAlarm() {
  const alarmInput = document.getElementById("alarm-time").value;
  if (!alarmInput) {
    document.getElementById("alarm-status").innerText = "Set a valid date and time.";
    return;
  }
  const alarmTime = new Date(alarmInput).getTime();
  const now = Date.now();
  if (alarmTime <= now) {
    document.getElementById("alarm-status").innerText = "Time must be in the future.";
    return;
  }
  document.getElementById("alarm-status").innerText = "Alarm set!";
  if (alarmTimeout) clearTimeout(alarmTimeout);
  alarmTimeout = setTimeout(() => {
    document.getElementById("alarm-status").innerText = "Time to take your medicine!";
    // Vibration API
    if ("vibrate" in navigator) {
      navigator.vibrate([500, 200, 500, 200, 500]);
    }
    // Add to history
    let list = document.getElementById("history-list");
    let li = document.createElement("li");
    li.innerText = "Medicine taken at " + new Date().toLocaleString();
    list.appendChild(li);
  }, alarmTime - now);
}

// Placeholder functions for accessibility features
function startBrailleToVibration() {
  document.getElementById("accessibility-output").innerText = "Braille to vibration feature (demo).";
  if ("vibrate" in navigator) navigator.vibrate([100, 100, 300, 100, 100]);
}
function startSignToSpeech() { document.getElementById("accessibility-output").innerText = "Sign language to speech feature (demo)."; }
function startObjectRecognition() { document.getElementById("accessibility-output").innerText = "Object recognition feature (demo)."; }