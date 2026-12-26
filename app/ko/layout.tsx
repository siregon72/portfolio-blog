import { getSiteMetadata, RootDocument } from "@/components/RootDocument";

export const metadata = getSiteMetadata("ko");

export default function RootLayout({ children }: LayoutProps<"/ko">) {
  return <RootDocument locale="ko">{children}</RootDocument>;
}
