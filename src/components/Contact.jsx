import { Mail, ArrowUpRight } from "lucide-react";
import { email, socials } from "../portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2>
        <Mail />
        Get in touch
      </h2>
      <a className="email" href={"mailto:" + email}>
        {email} <ArrowUpRight />
      </a>
      <div className="socials">
        {Object.entries(socials).map(([name, url]) => (
          <a key={name} href={url}>
            {name} <ArrowUpRight size={16} />
          </a>
        ))}
      </div>
    </section>
  );
}
