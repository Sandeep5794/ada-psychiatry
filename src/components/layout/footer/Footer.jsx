import {
  BUSINESS_HOURS,
  CONTACT,
  LEGAL_LINKS,
  QUICK_LINKS,
  RESOURCE_LINKS,
  SITE,
  SOCIAL_LINKS,
} from "@/data/site";
import FooterColumn from "./FooterColumn";
import Logo from "../header/Logo";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-black">
      <div className="md:py-12 py-8 md:px-24 px-12 grid grid-cols-1 gap-10  sm:grid-cols-2 lg:grid-cols-5">
        <FooterColumn title="Quick Links" links={QUICK_LINKS} />
        <FooterColumn title="Resources" links={RESOURCE_LINKS} />
        <FooterColumn title="Legal" links={LEGAL_LINKS} />

        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold font-display text-gold-border tracking-wide">
            Business Hours
          </h3>
          <ul className="flex flex-col gap-2">
            {BUSINESS_HOURS.map((entry) => (
              <li key={entry.days} className="text-sm text-white">
                {entry.days}
                <br />
                {entry.hours}
              </li>
            ))}
          </ul>
          <h3 className="mt-2 text-lg font-semibold text-gold-border tracking-wide font-display">
            For Careers
          </h3>
          <p className="text-white text-sm mb-0">Interested in joining the ADA Team?</p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-sm text-white hover:text-white/80 transition-colors duration-200"
          >
            {CONTACT.email}
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <Logo />
          </div>
          <div>
            <h3 className="mt-2 text-lg font-semibold text-gold-border tracking-wide font-display">
              Locate us
            </h3>
            <p className="text-sm text-white">{CONTACT.address}</p>
            <p className="text-sm text-white">{CONTACT.phone}</p>
          </div>

          <div className="">
            <h3 className="mt-2 text-lg font-semibold text-gold-border tracking-wide block font-display">
              Follow us
            </h3>
            <div className="flex gap-4 pt-2">
              {SOCIAL_LINKS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  <Image
                    src={social.icon}
                    alt={social.label}
                    width={20}
                    height={22}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-white text-xs">
        <p>© Ada Psychiatry. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
