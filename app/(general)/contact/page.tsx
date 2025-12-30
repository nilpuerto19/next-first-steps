import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact description",
  keywords: ['Contact', 'description'],
};

export default function ContactPage() {
  return (
    <div>
      <span className="text-5xl font-bold">Contact Page</span>
    </div>
  );
}