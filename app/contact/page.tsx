import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a corporate gifting quote from Rainbow Gate in Chennai. Share your occasion, quantity, and budget — we reply within 24 hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Get in touch" title="Let’s talk corporate gifts.">
        <p>
          Tell us about your requirement and we&apos;ll respond with product
          ideas and transparent pricing — usually within 24 hours. Prefer to
          talk? Call us or message us on WhatsApp.
        </p>
      </PageHeader>

      <ContactSection />
    </>
  );
}
