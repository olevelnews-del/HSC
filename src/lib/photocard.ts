/**
 * Photo cards — the ONLY downloadable/shareable artefacts on the site
 * (founder's rule: notes/PDFs are never downloadable). Cards are drawn on
 * a canvas in the science-lab style — light-blue paper, ink rules, blue accent bar —
 * with Kinetics branding and ONLY facts the caller passes in (chapter
 * name, real counts, the student's own test score). No fabricated stats.
 */

export type PhotoCardSpec = {
  headline: string;
  lines: string[];
  footer?: string;
  studentName?: string;
};

const PAPER = "#F4F8FE";
const CARD = "#FFFFFF";
const INK = "#17233B";
const LINE = "#D9E6F5";
const MUSTARD = "#2563EB";
const REDPEN = "#C93A2E";

export async function makePhotoCard(spec: PhotoCardSpec): Promise<Blob> {
  const W = 1200;
  const H = 630;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas unavailable");
  try {
    await document.fonts.ready;
  } catch {
    /* fall back to whatever fonts are already loaded */
  }

  // Paper ground + card sheet with the lab-blue margin bar.
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = CARD;
  ctx.fillRect(36, 36, W - 72, H - 72);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 1;
  ctx.strokeRect(48, 48, W - 96, H - 96);
  ctx.fillStyle = MUSTARD;
  ctx.fillRect(108, 36, 3, H - 72);

  const x = 148;
  // Wordmark + tagline.
  ctx.fillStyle = INK;
  ctx.font = "700 64px 'Hind Siliguri', sans-serif";
  ctx.fillText("Kinetics", x, 138);
  ctx.fillStyle = REDPEN;
  ctx.fillRect(x + 4, 156, 218, 5);
  ctx.fillStyle = "#1D4ED8";
  ctx.font = "600 26px 'Hind Siliguri', sans-serif";
  ctx.fillText("Learn with fun", x, 196);

  // Headline.
  ctx.fillStyle = INK;
  ctx.font = "700 58px 'Hind Siliguri', sans-serif";
  wrapText(ctx, spec.headline, x, 292, W - x - 90, 74);

  // Detail lines.
  ctx.font = "400 34px 'Hind Siliguri', sans-serif";
  ctx.fillStyle = INK;
  let y = 292 + lineCount(ctx, spec.headline, W - x - 90) * 74 + 26;
  for (const line of spec.lines) {
    ctx.fillText(line, x, y);
    y += 52;
  }

  // Student name, handwritten-style in the margin colour.
  if (spec.studentName) {
    ctx.fillStyle = REDPEN;
    ctx.font = "italic 34px 'Hind Siliguri', sans-serif";
    ctx.fillText(`— ${spec.studentName}`, x, y + 14);
  }

  // Footer rule + line.
  ctx.fillStyle = MUSTARD;
  ctx.fillRect(x, H - 118, 120, 5);
  ctx.fillStyle = INK;
  ctx.font = "400 26px 'Hind Siliguri', sans-serif";
  ctx.fillText(
    spec.footer ?? "পদার্থবিজ্ঞান ১ম পত্র · Kinetics",
    x,
    H - 74,
  );

  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("toBlob failed"))),
      "image/png",
    ),
  );
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
}

function lineCount(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): number {
  const words = text.split(" ");
  let lines = 1;
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines += 1;
      line = w;
    } else {
      line = test;
    }
  }
  return lines;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/** Share via the native sheet when files can be shared; otherwise download. */
export async function shareOrDownload(
  blob: Blob,
  filename: string,
  text: string,
): Promise<"shared" | "downloaded"> {
  const file = new File([blob], filename, { type: "image/png" });
  const nav = navigator as Navigator & {
    canShare?: (data: { files: File[] }) => boolean;
  };
  if (nav.canShare?.({ files: [file] }) && nav.share) {
    try {
      await nav.share({ files: [file], text });
      return "shared";
    } catch {
      /* user cancelled or share failed — fall through to download */
    }
  }
  downloadBlob(blob, filename);
  return "downloaded";
}
