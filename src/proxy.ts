import { NextResponse } from "next/server";

// Temporary probe: checks that proxy.ts runs on Cloudflare with OpenNext.
export function proxy() {
  const response = NextResponse.next();
  response.headers.set("x-proxy-probe", "ok");
  return response;
}
