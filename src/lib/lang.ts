import { cookies } from "next/headers";
import { LANG_COOKIE, toLang, type Lang } from "./i18n";

// Server side: the visitor's language from the cookie (pages are rendered per request).
export async function getLang(): Promise<Lang> {
  return toLang((await cookies()).get(LANG_COOKIE)?.value);
}
