import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteUrl } from "./content/seo";

function setMeta(selector, attribute, value) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement(selector.startsWith("link") ? "link" : "meta");
    const [, key, name] = selector.match(/\[(\w+)="([^"]+)"\]/);
    tag.setAttribute(key, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute(attribute, value);
}

export default function usePage(title, description, { noindex = false } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
    const url = siteUrl + path;
    document.title = title;
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[name="twitter:title"]', "content", title);
    if (description) {
      setMeta('meta[name="description"]', "content", description);
      setMeta('meta[property="og:description"]', "content", description);
      setMeta('meta[name="twitter:description"]', "content", description);
    }
    setMeta('meta[name="robots"]', "content", noindex ? "noindex" : "index, follow");
  }, [pathname, title, description, noindex]);
}
