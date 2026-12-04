import type { NextApiRequest, NextApiResponse } from "next";
import { renderToStaticMarkup } from "react-dom/server";
import { SiteHeader } from "@/components/site-header";

export default function handler(_request: NextApiRequest, response: NextApiResponse) {
  response.setHeader("Cache-Control", "public, max-age=300, stale-while-revalidate=3600");
  response.setHeader("Content-Type", "text/html; charset=utf-8");
  response.status(200).send(renderToStaticMarkup(SiteHeader()));
}
