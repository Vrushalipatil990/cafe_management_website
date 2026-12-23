const BASE_URL = "http://localhost:8080";

export async function adminFetch(url, options = {}) {

    const method = (options.method || "GET").toUpperCase();
    const headers = new Headers(options.headers);

    if (!["GET", "HEAD", "OPTIONS"].includes(method)) {

        const csrfResponse = await fetch(
            `${BASE_URL}/api/auth/csrf`,
            {
                credentials: "include",
                cache: "no-store"
            }
        );

        if (!csrfResponse.ok) {
            throw new Error("Unable to obtain security token");
        }

        const csrf = await csrfResponse.json();

        headers.set(csrf.headerName, csrf.token);
    }

    return fetch(url, {
        ...options,
        headers,
        credentials: "include"
    });
}