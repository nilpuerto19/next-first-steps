import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Pricing description",
  keywords: ['Pricing', 'Description'],
};

export default function PricingPage() {
  return (
    <div>
      <span className="text-5xl font-bold">Pricing Page</span>
    </div>
  );
}