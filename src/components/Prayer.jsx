import { useEffect, useState } from "react";
import { useLanguage } from "../hooks/useLanguage";

export const Prayer = ({ prayerName, prayerTime }) => {
  const { lang, t } = useLanguage();
  const [nextPrayer, setNextPrayer] = useState(null);

  useEffect(() => {
    !nextPrayer &&
      chrome.storage.local.get("nextPrayer", (data) => {
        if (data.nextPrayer) {
          console.log("hello", data.nextPrayer);
          setNextPrayer(data.nextPrayer.name);
        }
      });

    return () => {
      setNextPrayer(null);
    };
  }, []);

  return (
    <div
      className={` bg-white  ${
        t[nextPrayer] === prayerName
          ? "ring-2 ring-emerald-200"
          : "ring-1 ring-gray-500"
      } shadow-md flex ${
        lang.value === "ar" ? "flex-row-reverse" : "flex-row"
      }  items-center justify-between p-4 rounded-xl m-3 hover:shadow-lg transition-all duration-300 `}
    >
      {/* Prayer name */}
      <div
        className={`flex ${
          lang.value === "ar" ? "flex-row-reverse" : "flex-row"
        } items-center gap-3`}
      >
        <div
          className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${
            t[nextPrayer] === prayerName
              ? "from-emerald-500 to-teal-400"
              : "ring-gray-500 to-gray-600"
          } ${t[nextPrayer] === prayerName ? "animate-pulse" : ""}`}
        />
        <span className="text-lg font-semibold text-emerald-800 tracking-wide">
          {prayerName}
        </span>
      </div>

      {/* Prayer time */}
      <div className="flex items-center">
        <span className="font-mono text-lg text-emerald-900 tracking-wider">
          {prayerTime}
        </span>
      </div>
    </div>
  );
};
