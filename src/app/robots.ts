import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** This is a personal gift — ask search engines to stay away. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
