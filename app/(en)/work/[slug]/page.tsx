import type { Metadata } from "next";
import CaseStudy from "@/components/CaseStudy";
import { pageMetadata } from "@/components/Document";
import { content } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => content.en.cases.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = content.en.cases.find((item) => item.slug === slug);
  if (!study) return {};
  return pageMetadata("en", `/work/${slug}`, `${study.title} case study | M. Fayyadh Abdurrahman`, study.summary);
}

export default async function Page({ params }: Props) {
  return <CaseStudy locale="en" slug={(await params).slug} />;
}
