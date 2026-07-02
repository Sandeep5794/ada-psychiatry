"use client";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "../../../../public/assets/icons/Icon";

const GradientButton = ({
  title,
  onClick,
  icon = <ArrowLeftIcon />,
  className = "",
  children,
  showIcon = true,
  ...props
}) => {
  return (
    <Button
      onClick={onClick}
      className={`bg-primary-gradient text-black font-semibold text-base cursor-pointer transition-all duration-300 hover:-translate-y-1 rounded-[50px] inline-flex items-center gap-2 h-auto py-3 px-7 ${className}`}
    >
       {children || (
        <>
          <span>{title}</span>
          {showIcon && icon}
        </>
      )}
    </Button>
  );
};

export default GradientButton;
