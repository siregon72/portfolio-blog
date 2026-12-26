import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";
import { getMessages } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Contact",
  description: getMessages("ko").contactDescription,
};

export default function Contact() {
  return <ContactPage locale="ko" />;
}
