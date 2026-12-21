"use client";

import { useEffect, useRef, useState } from "react";
import { CompanyLogo } from "@/components/brand/company-logo";
import { cn } from "cn";

type Company = {
  code: string;
  nameEn: string;
  nameAr: string;
};

export function CompanyLogoCarousel({
  companies,
  isArabic,
  label,
}: {
  companies: readonly Company[];
  isArabic: boolean;
  label: string;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);

  const logos = companies.map((company) => ({
    code: company.code,
    name: isArabic ? company.nameAr : company.nameEn,
  }));

  useEffect(() => {
    const viewport = viewportRef.current;
    const group = groupRef.current;
    if (!viewport || !group) {
      return;
    }

    const update = () => {
      setOverflows(group.scrollWidth > viewport.clientWidth + 8);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(viewport);
    observer.observe(group);
    return () => observer.disconnect();
  }, [logos.length, isArabic]);

  return (
    <div
      className="company-logo-carousel py-2"
      aria-label={label}
      role="region"
      tabIndex={0}
    >
      <ul className="sr-only">
        {logos.map((logo) => (
          <li key={logo.code}>{logo.name}</li>
        ))}
      </ul>
      <div
        ref={viewportRef}
        className={cn(
          "company-logo-carousel-viewport",
          overflows && "company-logo-carousel-viewport-overflow",
        )}
        dir="ltr"
      >
        <div
          className={cn(
            "company-logo-carousel-track",
            overflows && "company-logo-carousel-track-animated",
          )}
        >
          <div
            ref={groupRef}
            className={cn(
              "company-logo-carousel-group",
              !overflows && "company-logo-carousel-group-fit",
            )}
          >
            {logos.map((logo) => (
              <CompanyLogo key={logo.code} code={logo.code} name={logo.name} />
            ))}
          </div>
          {overflows ? (
            <div className="company-logo-carousel-group" aria-hidden="true">
              {logos.map((logo) => (
                <CompanyLogo
                  key={`loop-${logo.code}`}
                  code={logo.code}
                  name={logo.name}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
