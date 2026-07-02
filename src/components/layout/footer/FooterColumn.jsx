import Link from 'next/link'

const FooterColumn = ({ title, links }) => {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-lg font-semibold font-display text-gold-border  tracking-wide">
        {title}
      </h3>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-white hover:text-white/80 transition-colors duration-200"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FooterColumn