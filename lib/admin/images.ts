"use client";

/** Redimensionne une image choisie par l'utilisateur (1 600 px max, JPEG) pour la stocker dans le navigateur. */
export async function fileToDataUrl(file: File, max = 1600, quality = 0.8): Promise<{ src: string; width: number; height: number; bytes: number }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const src = canvas.toDataURL("image/jpeg", quality);
  return { src, width, height, bytes: Math.round((src.length * 3) / 4) };
}

export const formatBytes = (n: number) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} Ko` : `${(n / 1024 / 1024).toFixed(1).replace(".", ",")} Mo`);
