import { imageCredits } from "@/data/imageCredits";

export default function ImageCredit({ src }: { src: string }) {
  const credit = imageCredits[src];
  if (!credit) return null;
  return <span className="mt-2 block text-xs leading-relaxed opacity-80">Photo: <a className="underline underline-offset-2" href={credit.sourceUrl} target="_blank" rel="noopener noreferrer">{credit.author}</a> · <a className="underline underline-offset-2" href={credit.licenseUrl} target="_blank" rel="noopener noreferrer">{credit.license}</a>. Resized or cropped for display.</span>;
}
