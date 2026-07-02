import { QUOTE_BANNER } from "@/data/quoteBanner"


const HomeQuoteSection = () => {
  return (
    <section className="bg-[url('/assets/images/quote-bg.svg')] bg-repeat-x md:py-10 py-5 bg-cover">
      <div className="py-16 text-center">
        <p className="text-8xl font-medium text-[#C18C2C] font-display">&ldquo;</p>
        <p className="text-3xl font-bold text-white font-display">{QUOTE_BANNER.quote}</p>
      </div>
    </section>
  )
}

export default HomeQuoteSection