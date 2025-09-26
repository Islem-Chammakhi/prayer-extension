import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import NextPrayer from "./components/NextPrayer";
import { Prayer } from "./components/Prayer";
import { useLanguage } from "./hooks/useLanguage";
import SetupForm from "./components/SetUpForm";
import Loading from "./components/Loading";

const prayerOrder = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

function App() {
  const [userConfig, setUserConfig] = useState(false);
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [hijriDate, setHijriDate] = useState(null);
  const { lang, t } = useLanguage();

  useEffect(() => {
    chrome.storage.local.get("prayerSettings", (data) => {
      if (data.prayerSettings) {
        setUserConfig(true);
      } else {
        setUserConfig(false);
      }
    });
  }, []);

  useEffect(() => {
    chrome.storage.local.get(["prayerTimes", "hijriDate"], (data) => {
      if (data.prayerTimes) {
        setPrayerTimes(data.prayerTimes);
      }
      if (data.hijriDate) {
        setHijriDate(data.hijriDate);
      }
    });

    const handleStorageChange = (changes, areaName) => {
      if (areaName === "local") {
        if (changes.prayerTimes) {
          setPrayerTimes(changes.prayerTimes.newValue);
        }
        if (changes.hijriDate) {
          setHijriDate(changes.hijriDate.newValue);
        }
      }
    };

    chrome.storage.onChanged.addListener(handleStorageChange);

    return () => {
      chrome.storage.onChanged.removeListener(handleStorageChange);
    };
  }, []);

  if (!userConfig) {
    return (
      <div className=" w-[430px] h-full bg-white/80 ">
        <SetupForm onSave={(config) => setUserConfig(config)} />
      </div>
    );
  }

  if (!prayerTimes || !hijriDate) {
    return <Loading />;
  }

  return (
    <div className=" w-[430px] h-full bg-white/80 ">
      <Navbar />
      <main>
        <NextPrayer />
        <div className="px-4 mt-4 text-center text-lg  font-bold text-emerald-700">
          <p className="mb-2" dir={lang.value === "ar" ? "rtl" : "ltr"}>
            {lang.value === "en"
              ? `${hijriDate.hijriDay} ${hijriDate.hijriMonthEn} ${hijriDate.hijriYear}`
              : `${hijriDate.hijriDay} ${hijriDate.hijriMonthAr} ${hijriDate.hijriYear}`}
          </p>
        </div>

        <h3 className="text-lg font-bold text-center text-emerald-700">
          {t.todayPrayers}
        </h3>
        {prayerOrder.map((name) => (
          <Prayer
            key={name}
            prayerName={t[name]}
            prayerTime={prayerTimes[name]}
          />
        ))}
      </main>
    </div>
  );
}

export default App;
