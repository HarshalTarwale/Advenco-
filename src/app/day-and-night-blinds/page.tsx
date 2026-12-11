import type { Metadata } from "next";
import CommercialBlindPage from "@/components/CommercialBlindPage";
import { productPage } from "@/data/catalog";

const content = productPage("day-and-night-blinds");
export const metadata: Metadata = { title: content.metaTitle, description: content.metaDescription };
export default function Page() { return <CommercialBlindPage content={content} />; }
