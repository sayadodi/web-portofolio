import { site } from "@/content/site";

export interface PageMetaInput {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

export function buildPageMeta({
  title,
  description,
  path = "/",
  image = "/og-image.png",
}: PageMetaInput) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${site.siteUrl}${normalizedPath === "/" ? "" : normalizedPath}`;
  const imageUrl = image.startsWith("http")
    ? image
    : `${site.siteUrl}${image.startsWith("/") ? image : `/${image}`}`;

  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: "id_ID" },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
  ];
}
