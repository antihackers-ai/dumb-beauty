import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (!request.cookies.get("db_session")) {
    response.headers.append("Set-Cookie", `db_session=${crypto.randomUUID()}; Path=/`);
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|images|static|favicon.ico).*)"],
};
