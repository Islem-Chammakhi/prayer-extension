import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { Fragment } from "react";
import { useLanguage } from "../hooks/useLanguage";

const languages = [
  { id: 1, name: "English", value: "en" },
  { id: 2, name: "العربية", value: "ar" },
];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();

  return (
    <nav className="w-full h-16 flex items-center justify-between px-4 shadow-md">
      {/* Logo */}
      <div className="rounded-full h-10 w-10 bg-gradient-to-r from-emerald-500 to-teal-400 flex items-center justify-center shadow">
        <img src="./images/48.png" alt="mosque icon" className="w-6 h-6" />
      </div>

      {/* Title */}
      <h1 className="flex-1 text-2xl font-bold text-center text-emerald-700">
        {t.title}
      </h1>

      {/* Language Selector */}
      <div className="w-32">
        <Listbox value={lang} onChange={setLang}>
          <div className="relative">
            <Listbox.Button className="relative w-full cursor-default rounded-lg bg-gradient-to-r from-emerald-500 to-teal-400 py-2 pl-3 pr-10 text-left text-white shadow-md focus:outline-none z-50">
              <span className="block truncate">{lang.name}</span>
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon className="h-5 w-5 text-white" />
              </span>
            </Listbox.Button>
            <Transition
              as={Fragment}
              leave="transition ease-in duration-100"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Listbox.Options className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm">
                {languages.map((lang) => (
                  <Listbox.Option
                    key={lang.id}
                    value={lang}
                    className={({ active }) =>
                      `relative cursor-default select-none py-2 pl-10 pr-4 z-50 ${
                        active
                          ? "bg-emerald-100 text-emerald-900"
                          : "text-gray-900"
                      }`
                    }
                  >
                    {({ selected }) => (
                      <>
                        <span
                          className={`block truncate ${
                            selected ? "font-medium" : "font-normal"
                          }`}
                        >
                          {lang.name}
                        </span>
                        {selected ? (
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-emerald-600">
                            <CheckIcon className="h-5 w-5" />
                          </span>
                        ) : null}
                      </>
                    )}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </Transition>
          </div>
        </Listbox>
      </div>
    </nav>
  );
}
