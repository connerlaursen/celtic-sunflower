import { getPublicSettings } from "../../../db/site-settings";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(await getPublicSettings());
}
