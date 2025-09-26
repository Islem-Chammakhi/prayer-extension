import React, { useState, useEffect } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { motion, AnimatePresence } from "framer-motion";

// Country and city data

const PRAYER_METHODS = [
  { id: 1, name: "Muslim World League" },
  { id: 2, name: "Islamic Society of North America (ISNA)" },
  { id: 4, name: "Umm al-Qura University, Makkah" },
  { id: 3, name: "Egyptian General Authority of Survey" },
  { id: 7, name: "Institute of Geophysics, University of Tehran" },
];

const COUNTRIES = [
  "Jamaica",
  "Comoros",
  "Zimbabwe",
  "Sint Maarten",
  "Laos",
  "Latvia",
  "Tajikistan",
  "United Kingdom",
  "Nicaragua",
  "Sudan",
  "Greece",
  "Lithuania",
  "Rwanda",
  "Senegal",
  "Monaco",
  "Lesotho",
  "Tunisia",
  "Vanuatu",
  "Ecuador",
  "Kuwait",
  "Philippines",
  "Chile",
  "Bahamas",
  "Tanzania",
  "Costa Rica",
  "Morocco",
  "Montenegro",
  "Micronesia",
  "Portugal",
  "United Arab Emirates",
  "Libya",
  "Luxembourg",
  "Jersey",
  "Solomon Islands",
  "Algeria",
  "Antigua and Barbuda",
  "Saint Helena, Ascension and Tristan da Cunha",
  "Brazil",
  "South Georgia",
  "Mali",
  "Pakistan",
  "Trinidad and Tobago",
  "Armenia",
  "Bangladesh",
  "Turks and Caicos Islands",
  "Turkmenistan",
  "Faroe Islands",
  "Palau",
  "Cuba",
  "Chad",
  "Bosnia and Herzegovina",
  "Botswana",
  "Estonia",
  "British Indian Ocean Territory",
  "French Southern and Antarctic Lands",
  "Greenland",
  "Christmas Island",
  "Pitcairn Islands",
  "Western Sahara",
  "Montserrat",
  "Bahrain",
  "Dominican Republic",
  "United States",
  "Cook Islands",
  "Colombia",
  "Guinea",
  "Ireland",
  "Maldives",
  "Panama",
  "Mozambique",
  "Oman",
  "Czechia",
  "Heard Island and McDonald Islands",
  "Saint Vincent and the Grenadines",
  "Haiti",
  "Nigeria",
  "British Virgin Islands",
  "Namibia",
  "Dominica",
  "Canada",
  "Guernsey",
  "Niger",
  "Indonesia",
  "Yemen",
  "Palestine",
  "Gabon",
  "Eritrea",
  "Cyprus",
  "Hong Kong",
  "Bouvet Island",
  "Slovakia",
  "Slovenia",
  "Niue",
  "Kiribati",
  "Germany",
  "Kosovo",
  "Ivory Coast",
  "Sri Lanka",
  "Saint Martin",
  "Belgium",
  "Israel",
  "Åland Islands",
  "Northern Mariana Islands",
  "Denmark",
  "Bermuda",
  "Gibraltar",
  "Syria",
  "Timor-Leste",
  "San Marino",
  "Gambia",
  "Peru",
  "Guinea-Bissau",
  "Sierra Leone",
  "Turkey",
  "Bolivia",
  "Norway",
  "Republic of the Congo",
  "Eswatini",
  "Paraguay",
  "Ukraine",
  "Malaysia",
  "Tonga",
  "Benin",
  "Sweden",
  "Tuvalu",
  "Mongolia",
  "South Africa",
  "Curaçao",
  "Australia",
  "Saint Kitts and Nevis",
  "Ghana",
  "Iraq",
  "Vietnam",
  "Guyana",
  "Azerbaijan",
  "Cameroon",
  "Egypt",
  "Iceland",
  "Venezuela",
  "Barbados",
  "Falkland Islands",
  "Malawi",
  "Kyrgyzstan",
  "Taiwan",
  "Bulgaria",
  "North Korea",
  "Andorra",
  "Angola",
  "Saint Barthélemy",
  "Russia",
  "Burkina Faso",
  "Vatican City",
  "Isle of Man",
  "Afghanistan",
  "Croatia",
  "Bhutan",
  "Belarus",
  "Cocos (Keeling) Islands",
  "New Zealand",
  "Madagascar",
  "Thailand",
  "Georgia",
  "India",
  "China",
  "Saint Pierre and Miquelon",
  "Puerto Rico",
  "Djibouti",
  "Saudi Arabia",
  "Iran",
  "Zambia",
  "Ethiopia",
  "Macau",
  "Guatemala",
  "Martinique",
  "Suriname",
  "Uruguay",
  "Italy",
  "New Caledonia",
  "Fiji",
  "Aruba",
  "São Tomé and Príncipe",
  "Switzerland",
  "DR Congo",
  "Finland",
  "Malta",
  "El Salvador",
  "Jordan",
  "Tokelau",
  "Nauru",
  "Poland",
  "Mauritania",
  "Wallis and Futuna",
  "Antarctica",
  "Guam",
  "North Macedonia",
  "Togo",
  "Myanmar",
  "Qatar",
  "France",
  "Mayotte",
  "Norfolk Island",
  "Seychelles",
  "Moldova",
  "South Sudan",
  "Brunei",
  "Japan",
  "Grenada",
  "Spain",
  "Caribbean Netherlands",
  "Papua New Guinea",
  "Uzbekistan",
  "Argentina",
  "South Korea",
  "Belize",
  "Réunion",
  "Mexico",
  "United States Virgin Islands",
  "Serbia",
  "United States Minor Outlying Islands",
  "Cape Verde",
  "Cambodia",
  "Romania",
  "Hungary",
  "Marshall Islands",
  "Somalia",
  "Albania",
  "French Polynesia",
  "Burundi",
  "Central African Republic",
  "French Guiana",
  "American Samoa",
  "Saint Lucia",
  "Uganda",
  "Honduras",
  "Kazakhstan",
  "Kenya",
  "Samoa",
  "Nepal",
  "Equatorial Guinea",
  "Lebanon",
  "Mauritius",
  "Liechtenstein",
  "Cayman Islands",
  "Anguilla",
  "Guadeloupe",
  "Austria",
  "Netherlands",
  "Svalbard and Jan Mayen",
  "Singapore",
  "Liberia",
];

const STORAGE_KEY = "prayerSettings";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function SetupForm({ onSave }) {
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [cities, setCities] = useState([]);
  const [city, setCity] = useState("");
  const [method, setMethod] = useState(PRAYER_METHODS[0].id);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);

  // Prefill from chrome.storage.local
  useEffect(() => {
    if (window.chrome?.storage?.local) {
      chrome.storage.local.get([STORAGE_KEY], (result) => {
        if (result[STORAGE_KEY]) {
          const { country, city, method } = result[STORAGE_KEY];
          if (country && COUNTRIES.includes(country)) {
            setCountry(country);
            fetchCities(country, city);
          }
          if (method) setMethod(method);
        } else {
          // Initial fetch for default country
          fetchCities(COUNTRIES[0]);
        }
      });
    } else {
      fetchCities(COUNTRIES[0]);
    }
    // eslint-disable-next-line
  }, []);

  // Fetch cities when country changes
  useEffect(() => {
    fetchCities(country);
    // eslint-disable-next-line
  }, [country]);

  // Fetch cities helper
  const fetchCities = async (selectedCountry, prefillCity) => {
    setLoadingCities(true);
    setCities([]);
    setCity("");
    try {
      const res = await fetch(
        "https://countriesnow.space/api/v0.1/countries/cities",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ country: selectedCountry }),
        }
      );
      const data = await res.json();
      if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
        setCities(data.data);
        if (prefillCity && data.data.includes(prefillCity)) {
          setCity(prefillCity);
        } else {
          setCity(data.data[0]);
        }
      } else {
        setCities([]);
        setCity("");
      }
    } catch (e) {
      setCities([]);
      setCity("");
    } finally {
      setLoadingCities(false);
    }
  };

  const validate = () => {
    const errs = {};
    if (!country) errs.country = "Country is required";
    if (!city) errs.city = "City is required";
    if (!method) errs.method = "Calculation method is required";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      if (window.chrome?.storage?.local) {
        chrome.runtime.sendMessage(
          { type: "SETTINGS_UPDATED", payload: { country, city, method } },
          (response) => {
            if (response?.success) {
              console.log("Prayer times fetched:", response.data);
              setShowSuccess(true);
              setTimeout(() => setShowSuccess(false), 2000);
              onSave({ country, city, method });
            } else {
              console.error("Error fetching prayer times");
            }
          }
        );
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-teal-100 to-emerald-100">
      <div className="w-full max-w-md bg-white/80 rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-center text-emerald-700 mb-6">
          Prayer Times Setup
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Country Dropdown */}
          <div>
            <label className="block text-emerald-800 font-medium mb-1">
              Country
            </label>
            <Listbox value={country} onChange={setCountry}>
              {({ open }) => (
                <div className="relative">
                  <Listbox.Button className="relative w-full cursor-pointer rounded-lg bg-white/90 py-2 pl-4 pr-10 text-left border border-emerald-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 transition">
                    <span className="block truncate">{country}</span>
                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                      <ChevronUpDownIcon
                        className="h-5 w-5 text-emerald-400"
                        aria-hidden="true"
                      />
                    </span>
                  </Listbox.Button>
                  <Transition
                    show={open}
                    as={React.Fragment}
                    enter="transition ease-out duration-150"
                    enterFrom="opacity-0 scale-95"
                    enterTo="opacity-100 scale-100"
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100 scale-100"
                    leaveTo="opacity-0 scale-95"
                  >
                    <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none">
                      {COUNTRIES.map((c) => (
                        <Listbox.Option
                          key={c}
                          className={({ active }) =>
                            classNames(
                              active
                                ? "bg-emerald-100 text-emerald-900"
                                : "text-gray-900",
                              "cursor-pointer select-none relative py-2 pl-10 pr-4"
                            )
                          }
                          value={c}
                        >
                          {({ selected }) => (
                            <>
                              <span
                                className={classNames(
                                  selected ? "font-semibold" : "font-normal",
                                  "block truncate"
                                )}
                              >
                                {c}
                              </span>
                              {selected ? (
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-emerald-600">
                                  <CheckIcon
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                  />
                                </span>
                              ) : null}
                            </>
                          )}
                        </Listbox.Option>
                      ))}
                    </Listbox.Options>
                  </Transition>
                </div>
              )}
            </Listbox>
            {errors.country && (
              <span className="text-red-500 text-sm">{errors.country}</span>
            )}
          </div>
          {/* City Dropdown */}
          <div>
            <label className="block text-emerald-800 font-medium mb-1">
              City / Governorate
            </label>
            {loadingCities ? (
              <div className="w-full rounded-lg bg-white/90 py-2 px-4 border border-emerald-200 shadow-sm text-emerald-400 animate-pulse">
                Loading cities...
              </div>
            ) : cities.length > 0 ? (
              <Listbox value={city} onChange={setCity}>
                {({ open }) => (
                  <div className="relative">
                    <Listbox.Button className="relative w-full cursor-pointer rounded-lg bg-white/90 py-2 pl-4 pr-10 text-left border border-emerald-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 transition">
                      <span className="block truncate">{city}</span>
                      <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                        <ChevronUpDownIcon
                          className="h-5 w-5 text-emerald-400"
                          aria-hidden="true"
                        />
                      </span>
                    </Listbox.Button>
                    <Transition
                      show={open}
                      as={React.Fragment}
                      enter="transition ease-out duration-150"
                      enterFrom="opacity-0 scale-95"
                      enterTo="opacity-100 scale-100"
                      leave="transition ease-in duration-100"
                      leaveFrom="opacity-100 scale-100"
                      leaveTo="opacity-0 scale-95"
                    >
                      <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none">
                        {cities.map((ct) => (
                          <Listbox.Option
                            key={ct}
                            className={({ active }) =>
                              classNames(
                                active
                                  ? "bg-emerald-100 text-emerald-900"
                                  : "text-gray-900",
                                "cursor-pointer select-none relative py-2 pl-10 pr-4"
                              )
                            }
                            value={ct}
                          >
                            {({ selected }) => (
                              <>
                                <span
                                  className={classNames(
                                    selected ? "font-semibold" : "font-normal",
                                    "block truncate"
                                  )}
                                >
                                  {ct}
                                </span>
                                {selected ? (
                                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-emerald-600">
                                    <CheckIcon
                                      className="h-5 w-5"
                                      aria-hidden="true"
                                    />
                                  </span>
                                ) : null}
                              </>
                            )}
                          </Listbox.Option>
                        ))}
                      </Listbox.Options>
                    </Transition>
                  </div>
                )}
              </Listbox>
            ) : (
              <div className="w-full rounded-lg bg-white/90 py-2 px-4 border border-emerald-200 shadow-sm text-emerald-400">
                No cities found
              </div>
            )}
            {errors.city && (
              <span className="text-red-500 text-sm">{errors.city}</span>
            )}
          </div>
          {/* Calculation Method Dropdown */}
          <div>
            <label className="block text-emerald-800 font-medium mb-1">
              Prayer Calculation Method
            </label>
            <Listbox value={method} onChange={setMethod}>
              {({ open }) => (
                <div className="relative">
                  <Listbox.Button className="relative w-full cursor-pointer rounded-lg bg-white/90 py-2 pl-4 pr-10 text-left border border-emerald-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-200 transition">
                    <span className="block truncate">
                      {PRAYER_METHODS.find((m) => m.id === method)?.name ||
                        "Select method"}
                    </span>
                    <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                      <ChevronUpDownIcon
                        className="h-5 w-5 text-emerald-400"
                        aria-hidden="true"
                      />
                    </span>
                  </Listbox.Button>

                  <Transition
                    show={open}
                    as={React.Fragment}
                    enter="transition ease-out duration-150"
                    enterFrom="opacity-0 scale-95"
                    enterTo="opacity-100 scale-100"
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100 scale-100"
                    leaveTo="opacity-0 scale-95"
                  >
                    <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none">
                      {PRAYER_METHODS.map((m) => (
                        <Listbox.Option
                          key={m.id}
                          className={({ active }) =>
                            classNames(
                              active
                                ? "bg-emerald-100 text-emerald-900"
                                : "text-gray-900",
                              "cursor-pointer select-none relative py-2 pl-10 pr-4"
                            )
                          }
                          value={m.id}
                        >
                          {({ selected }) => (
                            <>
                              <span
                                className={classNames(
                                  selected ? "font-semibold" : "font-normal",
                                  "block truncate"
                                )}
                              >
                                {m.name}
                              </span>
                              {selected ? (
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-emerald-600">
                                  <CheckIcon
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                  />
                                </span>
                              ) : null}
                            </>
                          )}
                        </Listbox.Option>
                      ))}
                    </Listbox.Options>
                  </Transition>
                </div>
              )}
            </Listbox>
            {errors.method && (
              <span className="text-red-500 text-sm">{errors.method}</span>
            )}
          </div>
          {/* Submit */}
          <button
            type="submit"
            className="w-full py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-400 text-white font-semibold shadow-md hover:from-emerald-600 hover:to-teal-500 transition hover:cursor-pointer"
          >
            Save Settings
          </button>
        </form>
        {/* Success Toast */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed left-1/2 -translate-x-1/2 bottom-8 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg text-center z-50"
            >
              Settings saved successfully!
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
