/**
 * Stops a deploy that would publish the wrong address: canonical links, the
 * sitemap and social cards are all built from PUBLIC_SITE_URL.
 */
const value = process.env.PUBLIC_SITE_URL;
const url = value && URL.canParse(value) ? new URL(value) : null;
if (url?.protocol !== "https:" || url.pathname !== "/") {
  console.error(
    "Set PUBLIC_SITE_URL to the public address first, for example https://example.com",
  );
  process.exit(1);
}
console.log(`Deploying for ${url.origin}`);

export {};
