import type { Metadata } from "next";
import { BlogPage } from "@/components/pages/BlogPage";
import { getMessages } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Blog",
  description: getMessages("ko").blogDescription,
};

export default function Blog() {
  return <BlogPage locale="ko" />;
}
