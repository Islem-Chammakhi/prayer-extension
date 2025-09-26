let adhanAudio = null;
let reminderAudio = null;
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "PLAY_ADHAN") {
    if (!adhanAudio) {
      adhanAudio = new Audio(chrome.runtime.getURL("./audios/adhan.mp3"));
      adhanAudio.loop = false;
    }
    adhanAudio.play();
    sendResponse({ status: "playing" });
  }

  if (message.type === "STOP_ADHAN") {
    if (adhanAudio) {
      adhanAudio.pause();
      adhanAudio.currentTime = 0;
    }
    sendResponse({ status: "stopped" });
  }

  if (message.type === "PLAY_REMINDER") {
    const lang = message.lang || "en";
    const prayerName = message.prayerName;
    let url = `./audios/${lang}.mp3`;
    if (lang === "ar") {
      url = `./audios/${prayerName}.mp3`;
    }
    if (!reminderAudio) {
      reminderAudio = new Audio(chrome.runtime.getURL(url));
      reminderAudio.loop = false;
    }
    reminderAudio.play();
    sendResponse({ status: "playing" });
  }

  if (message.type === "STOP_REMINDER") {
    if (reminderAudio) {
      reminderAudio.pause();
      reminderAudio.currentTime = 0;
    }
    sendResponse({ status: "stopped" });
  }
});
