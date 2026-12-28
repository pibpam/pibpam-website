import type { NextApiRequest, NextApiResponse } from "next";
import { promisify } from "util";
import { Stream } from "stream";

const pipeline = promisify(Stream.pipeline);

const GALLERY_URL = "https://pibpam.s3.us-east-1.amazonaws.com/gallery/";

// Só a galeria: aceitar qualquer URL deixaria o servidor acessar outros endereços (SSRF).
function parseGalleryUrl(image: unknown) {
  if (typeof image !== "string") return null;
  try {
    // href vem normalizado, então "../" não escapa da pasta da galeria.
    const { href } = new URL(image);
    return href.startsWith(GALLERY_URL) ? href : null;
  } catch {
    return null;
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // http://localhost:3000/api/download?image=https://pibpam.s3.us-east-1.amazonaws.com/gallery/c8b5c798-fdec-4c50-b5d2-0f9be3f0f6d3.jpeg
  const url = parseGalleryUrl(req.query.image);
  if (!url) return res.status(400).json({ message: "Imagem inválida" });

  const response = await fetch(url, { redirect: "error" });
  if (!response.ok) {
    return res.status(404).json({ message: "Imagem não encontrada" });
  }

  const fileName = url.slice(GALLERY_URL.length);

  res.setHeader("Content-Type", "image/jpeg");
  res.setHeader("Content-Disposition", "attachment; filename=" + fileName);
  //@ts-ignore
  await pipeline(response.body, res);
}
