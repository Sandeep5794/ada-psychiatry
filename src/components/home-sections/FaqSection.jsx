import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import GradientButton from "../common/ui-items/GradientButton";
import Link from "next/link";
import { ArrowLeftIcon } from "../../../public/assets/icons/Icon";
import { FAQ_SECTION } from "@/data/faqs";
import HomeSectionHeading from "../common/cards/HomeSectionHeading";

const FaqSection = () => {
    const defaultValue = FAQ_SECTION.items.find((item) => item.defaultOpen)?.id;
  return (
    <section className="faq-section pb-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HomeSectionHeading title={FAQ_SECTION.heading}/>

        <div>
          <Accordion
            type="single"
            collapsible
            defaultValue={defaultValue}
            className="w-full max-w-3xl"
          >
            {FAQ_SECTION.items.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger className="md:text-2xl text-xl font-bold font-display">{item.question}</AccordionTrigger>
                <AccordionContent className="md:text-2xl xl:pl-8 text-base">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-16 text-center">
            <GradientButton asChild variant="outline" className="min-w-83">
            <Link
              href={FAQ_SECTION.ctaHref}
              className="inline-flex items-center gap-2"
            >
              {FAQ_SECTION.ctaLabel} <ArrowLeftIcon />
            </Link>
          </GradientButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
