import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";
import { pageMetadata } from "@/components/Document";
import { content } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => content.id.cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = content.id.cases.find((item) => item.slug === slug);
  if (!study) return {};
  return pageMetadata("id", `/work/${slug}`, `Studi kasus ${study.title} | M. Fayyadh Abdurrahman`, study.summary);
}

export default async function Page({ params }: Props) {
  return <CaseStudy locale="id" slug={(await params).slug} />;
}
