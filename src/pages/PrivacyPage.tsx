import { useState } from "react";
import { downloadJson, exportMyData, listStoredData } from "../privacy";
import type { StoredItem } from "../privacy";
import SectionHeading from "../components/SectionHeading";

interface PrivacyPageProps {
  onDeleteAll: () => void;
}

function readItems(): StoredItem[] {
  try {
    return listStoredData(window.localStorage);
  } catch {
    return [];
  }
}

const buttonClass = "rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 shadow-sm transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-violet-600";

export default function PrivacyPage({ onDeleteAll }: PrivacyPageProps) {
  const [items, setItems] = useState<StoredItem[]>(readItems);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  function exportData(): void {
    try {
      const json = exportMyData(window.localStorage, new Date());
      downloadJson("campusflow-data.json", json);
    } catch {
      // Storage may be disabled by the browser.
    }
  }

  function confirmDelete(): void {
    onDeleteAll();
    setItems(readItems());
    setConfirmingDelete(false);
  }

  return (
    <>
      <title>Your data · CampusFlow</title>
      <section className="mx-auto w-[min(100%-2.5rem,900px)] py-10 pb-16">
        <SectionHeading eyebrow="PRIVACY" title="Your data">
          <p className="m-0 max-w-[650px] text-sm leading-6 text-slate-600">
            CampusFlow stores projects you add and your weather choice in this browser. The information stays here until you delete it. Project and deadline examples are loaded from this app. If you choose Show weather, your browser contacts Open-Meteo for Riga weather; that service receives your IP address and normal request headers. We do not request your precise location, use analytics, or send your projects to a server.
          </p>
        </SectionHeading>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" aria-labelledby="stored-data-heading">
          <h2 id="stored-data-heading" className="m-0 text-lg font-extrabold text-slate-900">Stored in this browser</h2>
          {items.length === 0 ? (
            <p className="mb-0 mt-3 text-sm text-slate-500">Nothing is stored.</p>
          ) : (
            <ul className="mb-0 mt-3 divide-y divide-slate-100 p-0">
              {items.map((item) => (
                <li key={item.key} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                  <code className="break-all text-slate-700">{item.key}</code>
                  <span className="text-slate-500">{item.bytes} bytes</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" aria-labelledby="manage-data-heading">
          <h2 id="manage-data-heading" className="m-0 text-lg font-extrabold text-slate-900">Manage your data</h2>
          <p className="mb-4 mt-2 text-sm leading-6 text-slate-600">Export creates a readable JSON file on your device. Delete removes CampusFlow data from this browser, including saved projects and weather consent.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className={buttonClass} onClick={exportData}>Export my data</button>
            {!confirmingDelete ? (
              <button type="button" className={buttonClass} onClick={() => setConfirmingDelete(true)}>Delete my data</button>
            ) : (
              <fieldset className="flex flex-wrap items-center gap-3 border-0 p-0">
                <legend className="w-full text-sm font-semibold text-red-700">This deletes all CampusFlow data in this browser.</legend>
                <button type="button" className="rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-red-900" onClick={confirmDelete}>Yes, delete everything</button>
                <button type="button" className={buttonClass} onClick={() => setConfirmingDelete(false)}>Cancel</button>
              </fieldset>
            )}
          </div>
        </section>
      </section>
    </>
  );
}
