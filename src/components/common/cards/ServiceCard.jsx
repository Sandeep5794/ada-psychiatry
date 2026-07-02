import Link from "next/link"
import { getIcon } from "../../../../public/assets/icons/Icon";

const ServiceCard = ({ service }) => {
  const Icon = getIcon(service.icon);
  return (
    <Link
      href={service.href}
      className="flex flex-col items-center gap-3 rounded-lg p-6 text-center"
    >
      <span className="flex size-24 items-center justify-center rounded-full bg-[#F7EED9]">
        {Icon ? <Icon className="size-14" /> : null}
      </span>
      <span className="md:text-xl text-base font-bold font-display">{service.title}</span>
    </Link>
  )
}

export default ServiceCard