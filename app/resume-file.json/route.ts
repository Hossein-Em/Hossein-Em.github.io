import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const pdf = await readFile(join(process.cwd(), "public", "Hossein_Emami_Resume.pdf"));
  return Response.json({ pdf: pdf.toString("base64") });
}
