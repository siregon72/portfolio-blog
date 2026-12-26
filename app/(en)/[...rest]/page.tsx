import { notFound } from "next/navigation";

// With one root layout per language, unmatched URLs only reach the styled
// not-found page through a catch-all route.
export default function UnmatchedPage() {
  notFound();
}
