import { STATES_SECTION } from "@/data/states";
import StateCard from "../common/cards/StateCard";
import HomeSectionHeading from "../common/cards/HomeSectionHeading";

const StateSection = () => {
  return (
    <section className="state-section md:py-24 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HomeSectionHeading title={STATES_SECTION.heading}/>
        
        <div className="grid grid-cols-1 gap-16  sm:grid-cols-3">
          {STATES_SECTION.states.map((state) => (
            <StateCard key={state.id} state={state} />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default StateSection;
