const checkPrayerSettings = () => {
  return new Promise((resolve) => {
    chrome.storage.local.get("prayerSettings", (data) => {
      if (data.prayerSettings) {
        console.log("Prayer settings found in storage:", data.prayerSettings);
        resolve(data.prayerSettings); // retourne bien les settings
      } else {
        console.log("No prayer settings found in storage.");
        resolve(null);
      }
    });
  });
};

const prayerTimes = async () => {
  const prayerSettings = await checkPrayerSettings();
  if (!prayerSettings) {
    console.log("No prayer settings available. Cannot fetch prayer times.");
    return;
  }
  const { city, country, method } = prayerSettings;
  try {
    const res = await fetch(
      `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=${method}`
    );
    const data = await res.json();
    const hijriMonth = data.data.date.hijri.month;
    const hijriYear = data.data.date.hijri.year;
    const hijriDay = data.data.date.hijri.day;
    // Garder seulement les 5 prières
    const timings = data.data.timings;

    const filteredTimings = {
      Fajr: timings.Fajr,
      Dhuhr: timings.Dhuhr,
      Asr: timings.Asr,
      Maghrib: timings.Maghrib,
      Isha: timings.Isha,
    };

    const filteredDate = {
      hijriDay,
      hijriMonthAr: hijriMonth.ar,
      hijriMonthEn: hijriMonth.en,
      hijriYear,
    };
    chrome.storage.local.set(
      { prayerTimes: filteredTimings, hijriDate: filteredDate },
      () => {
        console.log("data saved successfully");
      }
    );
  } catch (err) {
    console.log(err);
  }
};

const nextPrayer = () => {
  chrome.storage.local.get(["prayerTimes"], (data) => {
    if (data.prayerTimes) {
      const prayerTimes = data.prayerTimes;
      const now = new Date();

      // Construire un tableau avec Date complète pour aujourd'hui
      const prayerArray = Object.entries(prayerTimes).map(([name, time]) => {
        const [h, m] = time.split(":").map(Number);
        const date = new Date();
        date.setHours(h, m, 0, 0);
        return { name, time, date };
      });

      // Trier par heure
      prayerArray.sort((a, b) => a.date - b.date);

      // Trouver la première prière future
      let next = prayerArray.find((p) => p.date > now);

      // Si aucune prière n’est trouvée → prochaine est Fajr (demain)
      if (!next) {
        const fajrTime = prayerTimes.Fajr;
        const [h, m] = fajrTime.split(":").map(Number);
        const fajrDate = new Date();
        fajrDate.setDate(fajrDate.getDate() + 1);
        fajrDate.setHours(h, m, 0, 0);
        next = { name: "Fajr", time: fajrTime, date: fajrDate };
      }
      chrome.storage.local.set(
        {
          nextPrayer: {
            name: next.name,
            time: next.time,
          },
        },
        () => {
          console.log("next prayer is :", next.name);
        }
      );
    }
  });
};

const prayerNotifier = () => {
  chrome.storage.local.get(["nextPrayer"], (data) => {
    if (!data.nextPrayer) return;

    const { name, time } = data.nextPrayer;
    const [h, m] = time.split(":").map(Number);
    const now = new Date();

    const prayerDate = new Date();
    prayerDate.setHours(h, m, 0, 0);

    const diffMs = prayerDate - now; // différence en millisecondes
    const diffMinutes = Math.floor(diffMs / 1000 / 60);
    // if (diffMinutes <= 0 && diffMinutes > -1)

    if (diffMinutes === 0) {
      console.log(`Time to adhan for ${name}!`);
      playAdhanNotification(name);
    } else if (diffMinutes === 15) {
      console.log(`15 minutes left for ${name}!`);
      playReminderNotification(name);
    } else {
      console.log(`Not time yet for ${name}. Remaining: ${diffMinutes} min`);
    }
  });
};

const ensureOffscreen = async () => {
  const existing = await chrome.offscreen.hasDocument();
  if (existing) return;

  await chrome.offscreen.createDocument({
    url: "offscreen.html",
    reasons: ["AUDIO_PLAYBACK"],
    justification: "Play prayer sound",
  });
};

async function playAdhan() {
  await ensureOffscreen();
  chrome.runtime.sendMessage({ type: "PLAY_ADHAN" });
}

async function stopAdhan() {
  chrome.runtime.sendMessage({ type: "STOP_ADHAN" });
}

async function playReminder(prayerName, lang = "en") {
  await ensureOffscreen();
  chrome.runtime.sendMessage({ type: "PLAY_REMINDER", lang, prayerName });
}

async function stopReminder() {
  chrome.runtime.sendMessage({ type: "STOP_REMINDER" });
}

const playAdhanNotification = (prayerName) => {
  // Créer notification
  let msg = `It's time for the ${prayerName} prayer.`;
  playAdhan();
  chrome.storage.local.get(["language"], (data) => {
    console.log(data.language);
    if (data.language && data.language.value === "ar") {
      prayerName =
        prayerName === "Fajr"
          ? "الفجر"
          : prayerName === "Dhuhr"
          ? "الظهر"
          : prayerName === "Asr"
          ? "العصر"
          : prayerName === "Maghrib"
          ? "المغرب"
          : prayerName === "Isha"
          ? "العشاء"
          : prayerName;
      msg = ` حان وقت اذان صلاة ${prayerName}`;
    }
    chrome.notifications.create(prayerName + "prayerNotif", {
      type: "basic",
      iconUrl: "./images/128.png",
      title: "Adhan - " + prayerName,
      message: msg,
      priority: 2,
      requireInteraction: true,
      buttons: [{ title: "Mute", iconUrl: "./images/mute.png" }],
    });
  });
};

const playReminderNotification = (prayerName) => {
  let msg = `Only fifteen minutes left until ${prayerName} Adhan.`;
  let lang = "en";
  chrome.storage.local.get(["language"], (data) => {
    console.log(data.language);
    if (data.language && data.language.value === "ar") {
      lang = "ar";
      prayerName =
        prayerName === "Fajr"
          ? "الفجر"
          : prayerName === "Dhuhr"
          ? "الظهر"
          : prayerName === "Asr"
          ? "العصر"
          : prayerName === "Maghrib"
          ? "المغرب"
          : prayerName === "Isha"
          ? "العشاء"
          : prayerName;
      msg = ` لم يتبق سوى خمسة عشر دقيقة على أذان ${prayerName}`;
    }
    playReminder(prayerName, lang);
    chrome.notifications.create(prayerName + "prayerReminder", {
      type: "basic",
      iconUrl: "./images/128.png",
      title: "Reminder - " + prayerName,
      message: msg,
      priority: 2,
      buttons: [{ title: "Mute", iconUrl: "./images/mute.png" }],
    });
  });
};

// ! onInstalled

chrome.runtime.onInstalled.addListener(async () => {
  console.log("extension installed sucessfully");
});

// ! Lors du redémarrage du navigateur
chrome.runtime.onStartup.addListener(async () => {
  console.log("Browser started, refreshing prayer times...");
  await prayerTimes();
  nextPrayer();
  chrome.notifications.getAll((notifications) => {
    for (let id in notifications) {
      chrome.notifications.clear(id);
    }
  });
});

// ! Alarms

chrome.alarms.create("prayerNotifier", { periodInMinutes: 1 });

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "prayerNotifier") {
    prayerNotifier();
  }
  if (alarm.name === "updatePrayerTimes") {
    console.log("Updating prayer times...");
    await prayerTimes();
    nextPrayer();
  }
});

// ! notifications

chrome.notifications.onButtonClicked.addListener((notifId, btnIdx) => {
  if (notifId.includes("prayerNotif")) {
    if (btnIdx === 0) {
      stopAdhan();
    }
  }
  if (notifId.includes("prayerReminder")) {
    if (btnIdx === 0) {
      stopReminder();
    }
  }
  chrome.notifications.clear(notifId);
});

// ! message listener

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "SETTINGS_UPDATED") {
    const { country, city, method } = message.payload;
    chrome.storage.local.set(
      { prayerSettings: { country, city, method } },
      async () => {
        try {
          await prayerTimes();
          nextPrayer();
          console.log("Settings updated message received in background.");
          chrome.alarms.create("updatePrayerTimes", {
            periodInMinutes: 24 * 60, // 24h
          });
          sendResponse({ success: true });
        } catch (err) {
          console.error("Error updating settings:", err);
          sendResponse({ success: false });
        }
      }
    );
    return true;
  }
  if (message.type === "NEXT_PRAYER") {
    nextPrayer();
    sendResponse({ msg: "next prayer will be updated in few seconds !" });
    return true;
  }
});
