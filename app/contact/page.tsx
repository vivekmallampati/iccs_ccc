import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="2012 R St NW, Washington, DC 20009, USA"
        compact
      />
      <section className="py-12 md:py-16">
        <ContactForm />
      </section>
    </>
  );
}
