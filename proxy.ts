import { NextRequest, NextResponse } from "next/server";
export default async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname.startsWith("/api/wc")) {
    try {
      let targetPath: string;
      let targetUrl: URL;

      // Use Store API for products, cart, checkout
      if (
        pathname.startsWith("/api/wc/products") ||
        pathname.startsWith("/api/wc/cart") ||
        pathname.startsWith("/api/wc/checkout")
      ) {
        targetPath = pathname.replace("/api/wc", "/wp-json/wc/store/v1");
        targetUrl = new URL(targetPath, "https://columbia.dreamon.mn");

        // Add search params
        searchParams.forEach((value, key) => {
          targetUrl.searchParams.set(key, value);
        });

        const nonce = request.headers.get("X-WC-Store-API-Nonce");
        const sessionToken = request.headers.get("X-WC-Session");
        const jwtToken = request.headers.get("Authorization");
        const body =
          request.method !== "GET" ? await request.text() : undefined;

        const response = await fetch(targetUrl.toString(), {
          method: request.method,
          headers: {
            "Content-Type": "application/json",
            ...(nonce && { Nonce: nonce }),
            ...(sessionToken && { Cookie: sessionToken }),
            ...(jwtToken && { Authorization: jwtToken }),
          },
          credentials: "include",
          body: body,
        });

        console.log("→ Store API Request:", request.method, targetPath);

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Store API error:", response.status, errorText);
          return new NextResponse(errorText, { status: response.status });
        }

        const data = await response.json();
        const wcNonce = response.headers.get("Nonce");
        const nextResponse = NextResponse.json(data);

        if (wcNonce) {
          nextResponse.headers.set("Nonce", wcNonce);
        }

        const setCookies = response.headers.getSetCookie();
        const sessionCookie = setCookies.find((c) =>
          c.includes("wp_woocommerce_session"),
        );

        if (sessionCookie) {
          const fullCookie = sessionCookie.split(";")[0];
          nextResponse.headers.set("X-WC-Session", fullCookie);
        }

        return nextResponse;
      }

      // Use REST API v3 for everything else (categories, tags, etc)
      else {
        targetPath = pathname.replace("/api/wc", "/wp-json/wc/v3");
        targetUrl = new URL(targetPath, "https://columbia.dreamon.mn");

        searchParams.forEach((value, key) => {
          targetUrl.searchParams.set(key, value);
        });

        const username = process.env.WC_API_KEY || "your-consumer-key";
        const password = process.env.WC_API_SECRET || "your-consumer-secret";
        const basicAuth = Buffer.from(`${username}:${password}`).toString(
          "base64",
        );

        const response = await fetch(targetUrl.toString(), {
          method: request.method,
          headers: {
            Authorization: `Basic ${basicAuth}`,
            "Content-Type": "application/json",
          },
          body: request.method !== "GET" ? await request.text() : undefined,
        });

        if (!response.ok) {
          const errorText = await response.text();
          console.error("REST API error:", response.status, errorText);
          return new NextResponse(errorText, { status: response.status });
        }

        return response;
      }
    } catch (error) {
      console.error("Proxy error:", error);
      return new NextResponse(
        JSON.stringify({ error: "Internal proxy error" }),
        { status: 500, headers: { "Content-Type": "application/json" } },
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/account/:path*", "/api/wc/:path*", "/"],
};
