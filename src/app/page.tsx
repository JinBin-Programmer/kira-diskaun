import type { Metadata } from "next";
import DiscountCalculator from "@/components/DiscountCalculator";
export const metadata: Metadata = { title: "Kalkulator Diskaun & SST", description: "Kalkulator Diskaun & SST — percuma, mudah dan tepat." };
export default function HomePage() { return <DiscountCalculator />; }