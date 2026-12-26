import { getSiteMetadata, RootDocument } from "@/components/RootDocument";

export const metadata = getSiteMetadata("en");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
