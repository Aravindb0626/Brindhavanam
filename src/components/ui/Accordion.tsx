"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/types";
import { cn } from "@/lib/utils";

interface AccordionProps {
  items: FAQItem[];
  defaultOpenFirst?: boolean;
}

export function Accordion({
  items,
  defaultOpenFirst = true,
}: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    defaultOpenFirst && items.length > 0 ? items[0].id : null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="divide-y divide-sand-border border border-sand-border bg-surface">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${item.id}-panel`;
        const buttonId = `${item.id}-button`;

        return (
          <div key={item.id} className="px-5 py-4 md:px-7 md:py-5">
            <h3 className="font-display text-xl md:text-2xl font-normal text-charcoal">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="flex w-full items-center justify-between gap-4 text-left py-1 cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-forest transition-transform duration-200",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className={cn(
                "pt-3 text-sm md:text-base leading-relaxed text-charcoal-muted",
                !isOpen && "hidden"
              )}
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
