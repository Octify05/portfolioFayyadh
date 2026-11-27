import { socials } from "@/lib/site";

/** Profile links, each opening in a new tab. Instagram shows its handle. */
export default function Socials({ className = "", linkClassName = "text-link" }: { className?: string; linkClassName?: string }) {
  return (
    <ul className={className}>
      {socials.map((social) => (
        <li key={social.label}>
          <a href={social.href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
            {social.label}
            {social.detail && <span className="font-normal normal-case"> {social.detail}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
