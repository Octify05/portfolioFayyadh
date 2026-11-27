import { ArrowUpRight } from "lucide-react";
import type { Content } from "@/lib/content/types";
import { contact } from "@/lib/site";
import CopyEmail from "./CopyEmail";
import Mix from "./Mix";

export default function Contact({ c }: { c: Content }) {
  return (
    <section id="contact" aria-labelledby="contact-heading" data-theme="light" className="contact bg-ivory text-navy">
      <div className="wrap">
        <h2 id="contact-heading" className="contact-heading" data-lines>
          <Mix text={c.contact.heading} />
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-xl">{c.contact.description}</p>
        <div className="contact-actions">
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-navy">
            {c.contact.linkedin}
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="btn">
            {c.contact.instagram}
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
        <p className="mt-3 font-semibold">{contact.instagramHandle}</p>
        {contact.email && (
          <div className="mt-6 flex justify-center">
            <CopyEmail email={contact.email} text={c.contact} />
          </div>
        )}
      </div>
    </section>
  );
}
