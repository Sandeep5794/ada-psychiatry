import { getIcon } from "../../../../public/assets/icons/Icon";

const StepCard = ({ step }) => {
  const Icon = getIcon(step.icon);
  return (
    <div className="flex flex-col items-center gap-3 text-center ">
      <span className="flex size-14 items-center justify-center rounded-full ">
        {Icon ? <Icon className="size-5" /> : null}
      </span>
      <div className="max-w-50">
        <span className="text-sm font-black text-[28px] bg-[linear-gradient(90deg,#C18C2C_0%,#FCF38A_50%,#C18C2C_100%)] bg-clip-text text-transparent">
          {step.number}
        </span>
        <p className="text-sm text-white">{step.title}</p>
      </div>
    </div>
  );
};

export default StepCard;
