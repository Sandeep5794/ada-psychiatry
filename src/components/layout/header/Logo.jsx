import Image from "next/image"
import Link from "next/link"

const Logo = () => {
  return (
    <div>
        <Link href="/" className="inline-flex items-center gap-5">
            <Image alt="" src="/assets/images/ada-psychiatry-icon.svg" width={46} height={46} />
            <span className="text-white font-semibold">Ada Psychiatry</span>
        </Link>
    </div>
  )
}

export default Logo