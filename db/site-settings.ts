import { env } from "cloudflare:workers";

export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export type DayHours = { day: (typeof DAYS)[number]; value: string };

export type PublicSettings = {
  hours: DayHours[];
  isClosed: boolean;
  closedMessage: string;
  reopensNote: string;
  updatedAt: string;
};

type SettingsRow = {
  hours: string;
  is_closed: number;
  closed_message: string;
  reopens_note: string;
  owner_email: string | null;
  updated_at: string;
};

export const DEFAULT_HOURS: DayHours[] = [
  { day: "Monday", value: "10:00 AM – 5:00 PM" },
  { day: "Tuesday", value: "10:00 AM – 5:00 PM" },
  { day: "Wednesday", value: "10:00 AM – 5:00 PM" },
  { day: "Thursday", value: "10:00 AM – 5:00 PM" },
  { day: "Friday", value: "10:00 AM – 5:00 PM" },
  { day: "Saturday", value: "10:00 AM – 5:00 PM" },
  { day: "Sunday", value: "11:00 AM – 4:00 PM" },
];

const CREATE_SETTINGS_SQL = `
  CREATE TABLE IF NOT EXISTS site_settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    owner_email TEXT,
    hours TEXT NOT NULL,
    is_closed INTEGER NOT NULL DEFAULT 0,
    closed_message TEXT NOT NULL DEFAULT 'The shop is closed today.',
    reopens_note TEXT NOT NULL DEFAULT '',
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`;

async function getBinding() {
  if (!env.DB) throw new Error("The site database is unavailable.");
  await env.DB.prepare(CREATE_SETTINGS_SQL).run();
  await env.DB.prepare(
    `INSERT OR IGNORE INTO site_settings
      (id, hours, is_closed, closed_message, reopens_note)
     VALUES (?, ?, ?, ?, ?)`,
  )
    .bind(1, JSON.stringify(DEFAULT_HOURS), 0, "The shop is closed today.", "")
    .run();
  return env.DB;
}

function parseHours(value: string): DayHours[] {
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!Array.isArray(parsed) || parsed.length !== DAYS.length) return DEFAULT_HOURS;
    return DAYS.map((day, index) => {
      const item = parsed[index] as { day?: unknown; value?: unknown };
      return {
        day,
        value: typeof item?.value === "string" && item.value.trim()
          ? item.value.trim().slice(0, 60)
          : "Hours not posted",
      };
    });
  } catch {
    return DEFAULT_HOURS;
  }
}

function publicFromRow(row: SettingsRow): PublicSettings {
  return {
    hours: parseHours(row.hours),
    isClosed: Boolean(row.is_closed),
    closedMessage: row.closed_message,
    reopensNote: row.reopens_note,
    updatedAt: row.updated_at,
  };
}

export async function getPublicSettings(): Promise<PublicSettings> {
  try {
    const db = await getBinding();
    const row = await db.prepare("SELECT * FROM site_settings WHERE id = ?")
      .bind(1)
      .first<SettingsRow>();
    if (!row) throw new Error("Site settings were not initialized.");
    return publicFromRow(row);
  } catch (error) {
    console.error("Unable to load site settings", error);
    return {
      hours: DEFAULT_HOURS,
      isClosed: false,
      closedMessage: "The shop is closed today.",
      reopensNote: "",
      updatedAt: "",
    };
  }
}

export async function claimOwner(email: string) {
  const db = await getBinding();
  const normalizedEmail = email.trim().toLowerCase();
  await db.prepare(
    "UPDATE site_settings SET owner_email = ? WHERE id = ? AND (owner_email IS NULL OR owner_email = '')",
  ).bind(normalizedEmail, 1).run();
  const row = await db.prepare("SELECT owner_email FROM site_settings WHERE id = ?")
    .bind(1)
    .first<{ owner_email: string | null }>();
  return row?.owner_email?.toLowerCase() === normalizedEmail;
}

export async function isOwner(email: string) {
  const db = await getBinding();
  const row = await db.prepare("SELECT owner_email FROM site_settings WHERE id = ?")
    .bind(1)
    .first<{ owner_email: string | null }>();
  return row?.owner_email?.toLowerCase() === email.trim().toLowerCase();
}

export async function updateSettings(input: {
  hours: DayHours[];
  isClosed: boolean;
  closedMessage: string;
  reopensNote: string;
}) {
  const db = await getBinding();
  await db.prepare(
    `UPDATE site_settings
       SET hours = ?, is_closed = ?, closed_message = ?, reopens_note = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
  ).bind(
    JSON.stringify(input.hours),
    input.isClosed ? 1 : 0,
    input.closedMessage,
    input.reopensNote,
    1,
  ).run();
  return getPublicSettings();
}
