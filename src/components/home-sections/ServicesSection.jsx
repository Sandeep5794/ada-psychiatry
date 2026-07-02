import Link from "next/link";
import ServiceCard from "../common/cards/ServiceCard";
import GradientButton from "../common/ui-items/GradientButton";
import { ArrowLeftIcon } from "../../../public/assets/icons/Icon";
import { SERVICES, SERVICES_CTA } from "@/data/services";

const ServicesSection = () => {
  return (
    <section className="services-section py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-[2.5rem] font-bold text-center mb-10 font-display">
          Our Services
        </h1>
        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-6 mb-14">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="flex justify-center">
          <GradientButton asChild variant="outline">
            <Link
              href={SERVICES_CTA.href}
              className="inline-flex items-center gap-2"
            >
              {SERVICES_CTA.label} <ArrowLeftIcon />
            </Link>
          </GradientButton>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
