import { TREATMENT_FOCUS_AREAS } from "@/data/treatmentFocus";
import TreatmentFocusItem from "./TreatmentFocusItem";
import HomeSectionHeading from "../common/cards/HomeSectionHeading";

const TreatmentFocusSection = () => {
  return (
    <section className="treatment-focus-section xl:py-25 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HomeSectionHeading title={`Our Treatment Focus`}/>

        <div className="flex flex-col gap-16">
          {TREATMENT_FOCUS_AREAS.map((area) => (
            <TreatmentFocusItem key={area.id} area={area} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TreatmentFocusSection;
