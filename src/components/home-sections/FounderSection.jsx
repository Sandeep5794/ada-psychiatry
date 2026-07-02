"use client";
import { FOUNDER } from "@/data/founder"
import Image from "next/image"
import GradientButton from "../common/ui-items/GradientButton"

const FounderSection = () => {
  return (
    <section className="meet-the-founder-section md:pt-24 pt-6 md:pb-32 md:px-40 px-6 bg-[url('/assets/images/founder-bg.svg')] bg-repeat-x bg-cover">
        <div className="lg:flex block items-center max-w-7xl mx-auto">
            <div className="relative  overflow-hidden rounded-lg w-full lg:max-w-127.25 grow-0 shrink-0 basis-auto xl:-right-24 md:mb-0 mb-5">
                <Image src={FOUNDER.image.src} alt={FOUNDER.image.alt} width={509} height={330}/>
            </div>
            <div className="border-2 border-gold-border rounded-4xl pt-6 pb-6 pl-10 pr-10 xl:pt-10 xl:pb-12 xl:pr-16.5 xl:pl-32.5">
                <h1 className="text-4xl font-bold mb-2.5 font-display">{FOUNDER.title}</h1>
                <h2 className="font-semibold mb-4 text-2xl font-display">{FOUNDER.name}</h2>
                <p className="text-lg font-medium mb-4">{FOUNDER.credentials}</p>
                <blockquote className="text-[1.25rem]  mb-6">&ldquo;{FOUNDER.quote}&rdquo;</blockquote>
                <GradientButton title={FOUNDER.btnLabel} />
            </div>
        </div>
    </section>
  )
}

export default FounderSection