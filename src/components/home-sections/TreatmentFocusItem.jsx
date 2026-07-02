import Image from "next/image";
import Link from "next/link";
import GradientButton from "../common/ui-items/GradientButton";
import { cn } from "@/lib/utils";
import { ArrowLeftIcon } from "../../../public/assets/icons/Icon";

const TreatmentFocusItem = ({ area }) => {
    const imageFirst = area.imagePosition !== "right";
  return (
    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 max-w-4xl mx-auto md:border-0 border-b border-gold-border md:pb-0 pb-6">
      <div
        className={cn(
          "relative mx-auto aspect-square w-64 overflow-hidden rounded-full",
          !imageFirst && "md:order-2"
        )}
      >
        <Image src={area.image.src} alt={area.image.alt} className="object-cover" fill />
      </div>

      <div className={cn("flex flex-col gap-4 md:text-left text-center", !imageFirst && "md:order-1")}>
        <h3 className="text-xl font-semibold font-display">{area.title}</h3>
        <p className="text-black">{area.description}</p>
        <div>
          <GradientButton asChild variant="outline">
            <Link href={area.ctaHref} className="inline-flex items-center gap-2">
              {area.ctaLabel} <ArrowLeftIcon />
            </Link>
          </GradientButton>
        </div>
      </div>
    </div>
  )
}

export default TreatmentFocusItem