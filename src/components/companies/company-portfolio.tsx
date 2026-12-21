"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CompanyLogo } from "@/components/brand/company-logo";
import { cn } from "cn";

export type PortfolioCompany = {
  code: string;
  name: string;
  category: string;
  summary: string;
  location: string;
  website: string;
};

export function CompanyPortfolio({
  title,
  description,
  allLabel,
  visitLabel,
  companies,
}: {
  title: string;
  description: string;
  allLabel: string;
  visitLabel: string;
  companies: readonly PortfolioCompany[];
}) {
  const [filter, setFilter] = useState("all");

  const categories = useMemo(() => {
    const unique: string[] = [];
    for (const company of companies) {
      if (!unique.includes(company.category)) {
        unique.push(company.category);
      }
    }
    return unique;
  }, [companies]);

  const visible =
    filter === "all"
      ? companies
      : companies.filter((company) => company.category === filter);

  return (
    <div className="space-y-8">
      <div className="space-y-2 border-b border-border pb-6">
        <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <FilterChip
          active={filter === "all"}
          onClick={() => setFilter("all")}
        >
          {allLabel}
        </FilterChip>
        {categories.map((category) => (
          <FilterChip
            key={category}
            active={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </FilterChip>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((company) => (
          <article
            key={company.code}
            className="flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-foreground/10"
          >
            <div className="flex h-24 items-center justify-center bg-white px-5">
              <CompanyLogo
                code={company.code}
                name={company.name}
                size="tile"
                className="w-36"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2.5 p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] text-muted-foreground">{company.code}</p>
                  <h2 className="mt-0.5 text-sm font-medium tracking-tight text-foreground">
                    {company.name}
                  </h2>
                </div>
                <span className="rounded-full border border-border px-2 py-0.5 text-[10px] text-muted-foreground">
                  {company.category}
                </span>
              </div>
              <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
                {company.summary}
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <p className="inline-flex min-w-0 items-center gap-1 text-[11px] text-muted-foreground">
                  <MapPin className="size-3 shrink-0" />
                  <span className="truncate">{company.location}</span>
                </p>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-foreground px-2.5 py-1 text-[11px] font-medium text-background transition-opacity hover:opacity-90"
                >
                  {visitLabel}
                  <ArrowUpRight className="size-3" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-3.5 py-1.5 text-sm transition-colors",
        active
          ? "bg-foreground text-background"
          : "border border-border text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
