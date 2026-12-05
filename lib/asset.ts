/** Path to a file in public/, with the site's base path (plain <img> doesn't add it). */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;
