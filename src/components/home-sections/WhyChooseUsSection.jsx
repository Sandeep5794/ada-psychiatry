import Image from "next/image";
import { WHY_CHOOSE_US } from "../../data/whyChooseUs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const WhyChooseUsSection = () => {
    const defaultValue = WHY_CHOOSE_US.items.find((item) => item.defaultOpen)?.id;
  return (
    <>
      <section className="why-choose-us-section md:py-22 py-10 md:px-0 px-10 bg-[#F7EED9]">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center max-w-7xl mx-auto">
          <div className="relative md:mb-0 mb-6 z-10 w-full after:absolute after:left-6 after:top-6 after:w-full after:h-full after:border after:border-gold-border after:-z-10">
            <Image
              src={WHY_CHOOSE_US.image.src}
              alt={WHY_CHOOSE_US.image.alt}
              width={627}
              height={441}
            />
          </div>
          <div className="flex flex-col gap-4 xl:pl-12">
            <h2 className="md:text-4xl text-xl font-bold font-display">{WHY_CHOOSE_US.heading}</h2>

            <Accordion type="single" collapsible defaultValue={defaultValue}>
              {WHY_CHOOSE_US.items.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger className="md:text-2xl text-base font-semibold font-display">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="md:text-xl text-sm">
                    {item.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChooseUsSection;
