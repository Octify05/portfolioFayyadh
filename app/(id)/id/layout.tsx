import type { ReactNode } from "react";
import Document, { pageMetadata } from "@/components/Document";

export { viewport } from "@/components/Document";
export const metadata = pageMetadata("id");

export default function Layout({ children }: { children: ReactNode }) {
  return <Document locale="id">{children}</Document>;
}
