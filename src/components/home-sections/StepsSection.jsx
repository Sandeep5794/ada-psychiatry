import { STEPS_SECTION } from "@/data/steps";
import GradientButton from "../common/ui-items/GradientButton";
import Link from "next/link";
import StepCard from "../common/cards/StepCard";
import { ArrowLeftIcon } from "../../../public/assets/icons/Icon";

const StepsSection = () => {
  return (
    <section className="bg-black relative before:absolute before:left-0 after:left-0 after:absolute after:bottom-0 before:w-full  before:h-1.5 after:w-full after:h-1.5 after:bg-[linear-gradient(90deg,#C18C2C_0%,#FCF38A_50%,#C18C2C_100%)] before:bg-[linear-gradient(90deg,#C18C2C_0%,#FCF38A_50%,#C18C2C_100%)]
 before:top-0 before:z-10 py-24 before:content-['']">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-display font-black md:text-[2.5rem] text-2xl  text-center mb-10 xl:max-w-116 mx-auto bg-[linear-gradient(90deg,#C18C2C_0%,#FCF38A_50%,#C18C2C_100%)] bg-clip-text text-transparent">
          {STEPS_SECTION.heading}
        </h1>

        <div className="relative grid w-full grid-cols-2 gap-8 md:grid-cols-4 mb-12 md:px-0 px-6">
          {STEPS_SECTION.steps.map((step, index) => (
            <div key={step.id} className="relative">
              <StepCard step={step} />

              {index < STEPS_SECTION.steps.length - 1 && (
                <div className="hidden md:block absolute top-6 mx-auto left-1/2 right-0 w-1/2 translate-x-1/2 border-t-2 border-dashed border-white" />
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <GradientButton asChild variant="secondary">
            <Link
              href={STEPS_SECTION.ctaHref}
              className="inline-flex items-center gap-2"
            >
              {STEPS_SECTION.ctaLabel} <ArrowLeftIcon />
            </Link>
          </GradientButton>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
