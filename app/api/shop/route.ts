import { getChatGPTUser } from "../../chatgpt-auth";
import {
  DAYS,
  getPublicSettings,
  isAdmin,
  updateSettings,
  type DayHours,
} from "../../../db/site-settings";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getPublicSettings());
}

export async function PATCH(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return Response.json({ error: "Sign in to continue." }, { status: 401 });
  if (!(await isAdmin(user.email))) {
    return Response.json({ error: "This account does not have shopkeeper access." }, { status: 403 });
  }

  let payload: {
    hours?: unknown;
    isClosed?: unknown;
    closedMessage?: unknown;
    reopensNote?: unknown;
  };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!Array.isArray(payload.hours) || payload.hours.length !== DAYS.length) {
    return Response.json({ error: "Please provide hours for all seven days." }, { status: 400 });
  }

  const hours: DayHours[] = DAYS.map((day, index) => {
    const item = payload.hours![index] as { value?: unknown };
    return {
      day,
      value: typeof item?.value === "string" ? item.value.trim().slice(0, 60) : "",
    };
  });
  if (hours.some((item) => !item.value)) {
    return Response.json({ error: "Each day needs hours or the word Closed." }, { status: 400 });
  }

  const closedMessage = typeof payload.closedMessage === "string"
    ? payload.closedMessage.trim().slice(0, 160)
    : "";
  const reopensNote = typeof payload.reopensNote === "string"
    ? payload.reopensNote.trim().slice(0, 120)
    : "";
  if (payload.isClosed && !closedMessage) {
    return Response.json({ error: "Add a short closure message before showing the banner." }, { status: 400 });
  }

  const settings = await updateSettings({
    hours,
    isClosed: Boolean(payload.isClosed),
    closedMessage,
    reopensNote,
  });
  return Response.json(settings);
}
