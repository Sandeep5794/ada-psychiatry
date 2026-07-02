"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { NAV_ITEMS } from "@/data/navigation";
import GradientButton from "@/components/common/ui-items/GradientButton";
import { cn } from "@/lib/utils";

const MobileNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <X className="size-6 text-white hidden" />
        ) : (
          <Menu className="size-6 text-white" />
        )}
      </button>

      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-10 bg-black/50 transition-opacity duration-300",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {open ? (
        <div
          className={cn(
            "fixed left-0 top-0 z-50 h-full w-4/5 border-t border-white/10 bg-black px-4 py-5",
            "transition-transform duration-300 ease-in-out",
            open ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="mb-6 ml-auto"
          >
            <X className="size-6 text-white" />
          </button>
          <div className="flex flex-col gap-4 px-6 py-6 h-[90%]">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="flex flex-col gap-2">
                <Link
                  href={item.href}
                  className="text-sm font-medium text-white"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>

                {item.children?.length ? (
                  <div className="flex flex-col gap-2 pl-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="text-sm text-white/70"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}

            

            <GradientButton className="mt-auto" title="Book an Appointment" showIcon={false} />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default MobileNav;
