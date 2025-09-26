import { useEffect, useState } from "react";
import { useLanguage } from "../hooks/useLanguage";
import Loading from "./Loading";

const NextPrayer = () => {
  const [nextPrayer, setNextPrayer] = useState(null);
  const [countdown, setCountdown] = useState(null);
  const { t } = useLanguage();

  useEffect(() => {
    !nextPrayer &&
      chrome.storage.local.get("nextPrayer", (data) => {
        if (data.nextPrayer) {
          setNextPrayer(data.nextPrayer);
        }
      });

    const handleStorageChange = (changes, areaName) => {
      if (areaName === "local") {
        if (changes.nextPrayer) {
          setNextPrayer(changes.nextPrayer.newValue);
          console.log("it works !");
        }
      }
    };

    chrome.storage.onChanged.addListener(handleStorageChange);

    return () => {
      chrome.storage.onChanged.removeListener(handleStorageChange);
      setNextPrayer(null);
      setCountdown(null);
    };
  }, []);

  useEffect(() => {
    if (!nextPrayer) return;

    const interval = setInterval(() => {
      const now = new Date();

      // Construire l'heure cible
      const [h, m] = nextPrayer.time.split(":").map(Number);
      const target = new Date();
      target.setHours(h, m, 0, 0);

      let diff = target - now;

      // Si la prière est déjà passée → diff négatif → reset
      if (diff <= 0) {
        console.log("diff is :", diff);
        setCountdown("00:00:00");
        clearInterval(interval);
        chrome.runtime.sendMessage(
          {
            type: "NEXT_PRAYER",
          },
          (response) => {
            console.log(response.msg);
          }
        );
        return;
      }

      const hours = String(Math.floor(diff / (1000 * 60 * 60))).padStart(
        2,
        "0"
      );
      const minutes = String(
        Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      ).padStart(2, "0");
      const seconds = String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(
        2,
        "0"
      );

      setCountdown(`${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [nextPrayer]);

  if (!nextPrayer || !countdown) {
    return <Loading />;
  }

  return (
    <div className="flex items-center justify-between gap-8 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 font-semibold shadow-md hover:from-emerald-600 hover:to-teal-500 transition-all duration-300 p-5 m-2.5 h-full text-white">
      {/* Next Prayer Section */}
      <div className="text-center">
        <p className="text-sm opacity-90 mb-1 tracking-wide">{t.nextPrayer}</p>
        <h2 className="text-2xl font-bold mb-1 tracking-wide">
          {t[nextPrayer.name]}
        </h2>
        <p className="text-lg font-mono tracking-wider">{nextPrayer.time}</p>
      </div>

      {/* Countdown Section */}
      <div className="text-center">
        <p className="text-xs opacity-80 mb-1">{t.timeLeft} ⏳</p>
        <div className="text-3xl font-mono font-extrabold tracking-widest animate-pulse">
          {countdown}
        </div>
      </div>
    </div>
  );
};

export default NextPrayer;
