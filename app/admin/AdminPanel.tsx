"use client";

import { useState } from "react";
import type { DayHours, PublicSettings } from "../../db/site-settings";

export function AdminPanel({ initialSettings }: { initialSettings: PublicSettings }) {
  const [hours, setHours] = useState<DayHours[]>(initialSettings.hours);
  const [isClosed, setIsClosed] = useState(initialSettings.isClosed);
  const [closedMessage, setClosedMessage] = useState(initialSettings.closedMessage);
  const [reopensNote, setReopensNote] = useState(initialSettings.reopensNote);
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);
  const [saving, setSaving] = useState(false);

  function updateHours(index: number, value: string) {
    setHours((current) => current.map((item, itemIndex) => (
      itemIndex === index ? { ...item, value } : item
    )));
  }

  async function save() {
    setSaving(true);
    setStatus("");
    setError(false);
    try {
      const response = await fetch("/admin/api/shop", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ hours, isClosed, closedMessage, reopensNote }),
      });
      const result = await response.json() as PublicSettings & { error?: string };
      if (!response.ok) throw new Error(result.error || "Your changes could not be saved.");
      setHours(result.hours);
      setIsClosed(result.isClosed);
      setClosedMessage(result.closedMessage);
      setReopensNote(result.reopensNote);
      setStatus("Saved—your public site is up to date.");
    } catch (saveError) {
      setError(true);
      setStatus(saveError instanceof Error ? saveError.message : "Your changes could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="admin-panel">
      <div className="admin-section">
        <h2>Weekly hours</h2>
        <p>Type a time range, a seasonal note, or “Closed.”</p>
        <div className="hours-editor">
          {hours.map((item, index) => (
            <label key={item.day}>
              <span>{item.day}</span>
              <input
                value={item.value}
                onChange={(event) => updateHours(index, event.target.value)}
                maxLength={60}
                aria-label={`${item.day} hours`}
              />
            </label>
          ))}
        </div>
      </div>
      <div className="admin-section">
        <h2>Closure banner</h2>
        <p>Use this for weather days, holidays, or any unexpected closure.</p>
        <label className="closed-toggle">
          <input type="checkbox" checked={isClosed} onChange={(event) => setIsClosed(event.target.checked)} />
          <span>
            <strong>Show the closed banner</strong>
            <span>Visitors will see it across the top of the site.</span>
          </span>
        </label>
        <label className="field">
          <span>Headline</span>
          <textarea
            value={closedMessage}
            onChange={(event) => setClosedMessage(event.target.value)}
            maxLength={160}
            placeholder="We’re closed today while the storm passes."
          />
        </label>
        <label className="field">
          <span>Optional reopening note</span>
          <input
            value={reopensNote}
            onChange={(event) => setReopensNote(event.target.value)}
            maxLength={120}
            placeholder="Back tomorrow at 10:00 AM."
          />
        </label>
      </div>
      <div className="admin-actions">
        <p className={`save-status${error ? " is-error" : ""}`} role="status" aria-live="polite">
          {status || "Nothing changes until you press save."}
        </p>
        <button className="button button--primary save-button" type="button" onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save changes"} <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
