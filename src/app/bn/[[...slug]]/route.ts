import { NextResponse, type NextRequest } from "next/server";
import { LANG_COOKIE } from "@/lib/i18n";

// Old/shared "/bn/..." links: switch the visitor to Bengali and send them to the same
// page at its normal address (the site has no separate /bn pages).
export function GET(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = url.pathname.replace(/^\/bn/, "") || "/";
  const res = NextResponse.redirect(url, 307);
  res.cookies.set(LANG_COOKIE, "bn", { path: "/", maxAge: 31536000, sameSite: "lax" });
  return res;
}
