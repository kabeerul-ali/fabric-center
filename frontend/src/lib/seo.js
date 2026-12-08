const SITE_URL = "https://fizaul-fabric.netlify.app";
const BRAND = "Fizaul Fabric | Mahvish Fabric | Saurabh Fabric";

function setMeta(attribute, key, content) {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

export function setSeo({ title, description, path = "/", type = "website" }) {
  const canonicalUrl = new URL(path, SITE_URL).toString();
  document.title = title;
  setMeta("name", "description", description);
  setMeta("property", "og:type", type);
  setMeta("property", "og:site_name", BRAND);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", canonicalUrl);
  setMeta("name", "twitter:card", "summary");
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;
}

export { BRAND, SITE_URL };
