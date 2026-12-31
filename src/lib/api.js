
// Browser-safe API client for the agaricas-server backend.
// NOTE: unlike the other modules in this folder, this file must never
// import "server-only" — it runs in client components.

import { authClient } from "./auth-client";

const API_BASE =
    process.env.NEXT_PUBLIC_API_URL || "https://agaricas-server.vercel.app";

// Maps the UI sort values to the server's sort options
const SORT_OPTIONS = {
    featured: "newest",
    low: "price_asc",
    high: "price_desc",
};

async function getJson(url, signal) {
    const response = await fetch(url, { signal });

    const payload = await response.json().catch(() => null);

    if (!response.ok || !payload?.success) {
        throw new Error(payload?.message || "Request failed");
    }

    return payload;
}

// GET /api/packages — list with search, category filter, price range, sort and pagination
export async function fetchPackages(
    {
        search = "",
        category = "",
        minPrice = "",
        maxPrice = "",
        sort = "featured",
        featured = false,
        page = 1,
        limit = 9,
    } = {},
    signal
) {
    const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
        sort: SORT_OPTIONS[sort] || sort,
    });

    if (search.trim()) params.set("search", search.trim());
    if (category && category !== "All") params.set("category", category);
    if (minPrice !== "" && minPrice !== null && minPrice !== undefined) {
        params.set("minPrice", String(minPrice));
    }
    if (maxPrice !== "" && maxPrice !== null && maxPrice !== undefined) {
        params.set("maxPrice", String(maxPrice));
    }
    if (featured) params.set("featured", "true");

    const payload = await getJson(
        `${API_BASE}/api/packages?${params.toString()}`,
        signal
    );

    return {
        packages: payload.data || [],
        pagination: payload.pagination,
    };
}

// GET /api/packages/:idOrSlug — single package
export async function fetchPackage(idOrSlug, signal) {
    const payload = await getJson(
        `${API_BASE}/api/packages/${encodeURIComponent(idOrSlug)}`,
        signal
    );

    return payload.data;
}

// Bearer token from the Better Auth session (JWT plugin /token endpoint)
async function authHeaders() {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        const authError = new Error("Sign in required");
        authError.status = 401;
        throw authError;
    }

    return { Authorization: `Bearer ${data.token}` };
}

// POST /api/bookings — requires an authenticated session
export async function createBooking(booking) {
    const headers = await authHeaders();

    const response = await fetch(`${API_BASE}/api/bookings`, {
        method: "POST",
        headers: {
            ...headers,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(booking),
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok || !payload?.success) {
        const requestError = new Error(
            payload?.message || "Failed to submit booking"
        );
        requestError.status = response.status;
        throw requestError;
    }

    return payload.data;
}

// View model for package cards (list page, featured section)
export function toPackageCard(pkg) {
    const hasGuestRange =
        Number.isFinite(pkg.minGuests) && Number.isFinite(pkg.maxGuests);

    return {
        id: pkg.slug || String(pkg._id),
        name: pkg.name,
        category: pkg.category,
        price: pkg.price,
        guests: hasGuestRange
            ? `${pkg.minGuests}–${pkg.maxGuests} guests`
            : "Flexible guest count",
        image: pkg.image,
        description: pkg.description,
        tag: pkg.tag || "",
    };
}

// View model for the package detail page and booking summary.
// Normalizes the menu shape: items may be strings, [name, description]
// tuples or { name, description } objects depending on how they were seeded.
export function toPackageDetail(pkg) {
    const menuItems = Array.isArray(pkg.menuItems) ? pkg.menuItems : [];

    return {
        id: pkg.slug || String(pkg._id),
        name: pkg.name,
        category: pkg.category,
        price: pkg.price,
        minGuests: Number.isFinite(pkg.minGuests) ? pkg.minGuests : 10,
        maxGuests: Number.isFinite(pkg.maxGuests) ? pkg.maxGuests : 10000,
        image: pkg.image,
        description: pkg.description,
        tag: pkg.tag || "",
        features: Array.isArray(pkg.features) ? pkg.features : [],
        menu: menuItems.map((section) => ({
            category: section.category || "Menu",
            items: (Array.isArray(section.items) ? section.items : []).map(
                (item) => {
                    if (Array.isArray(item)) {
                        return [item[0] ?? "", item[1] ?? ""];
                    }

                    if (item && typeof item === "object") {
                        return [item.name ?? "", item.description ?? ""];
                    }

                    return [String(item ?? ""), ""];
                }
            ),
        })),
    };
}
