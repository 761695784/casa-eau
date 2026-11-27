import { NextResponse, type NextRequest } from "next/server";

/**
 * Protection d'accès de la démonstration (Basic Auth).
 * Active uniquement si DEMO_USER et DEMO_PASSWORD sont définis (ex. sur l'hébergement de préproduction).
 * En local, sans variables, le site reste accessible.
 * Ajoute aussi X-Robots-Tag: noindex sur toutes les réponses.
 */
export function proxy(request: NextRequest) {
  const user = process.env.DEMO_USER;
  const password = process.env.DEMO_PASSWORD;

  if (user && password) {
    const header = request.headers.get("authorization") ?? "";
    const [scheme, encoded] = header.split(" ");
    const [u, p] = scheme === "Basic" && encoded ? atob(encoded).split(":") : [];
    if (u !== user || p !== password) {
      return new NextResponse("Accès réservé à la démonstration.", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Demo Casamancaise", charset="UTF-8"' },
      });
    }
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
