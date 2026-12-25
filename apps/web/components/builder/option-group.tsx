import type { OptionMetadata } from "@baseforge/schema";
import { LockKeyhole, Minus, Package, PackageOpen } from "lucide-react";
import { Authjs } from "@/components/icons/authjs";
import { Docker } from "@/components/icons/docker";
import { PostgreSQL } from "@/components/icons/postgresql";
import { Prisma } from "@/components/icons/prisma";
import { shadcnui } from "@/components/icons/shadcn";

const icons = {
  ui: shadcnui,
  database: PostgreSQL,
  orm: Prisma,
  auth: Authjs,
  docker: Docker,
  "package-manager": Package,
};
type Group = keyof typeof icons;
type OptionGroupProps<T extends string> = {
  name: Group;
  legend: string;
  options: readonly OptionMetadata<T>[];
  selected: T;
  onSelect: (value: T) => void;
  noneLabel?: string;
  requiresPostgres?: boolean;
  error?: string;
};

export function OptionGroup<T extends string>({
  name,
  legend,
  options,
  selected,
  onSelect,
  noneLabel,
  requiresPostgres,
  error,
}: OptionGroupProps<T>) {
  return (
    <fieldset className="option-group">
      <legend>{legend}</legend>
      {error && <p role="alert">{error}</p>}
      {options.map((option) => {
        const locked = requiresPostgres && option.value !== "none";
        const Icon =
          option.value === "none"
            ? Minus
            : option.value === "pnpm"
              ? PackageOpen
              : icons[name];
        return (
          <label key={option.value} className="build-option">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={option.value === selected}
              disabled={locked}
              onChange={() => onSelect(option.value)}
              className="sr-only"
            />
            <Icon aria-hidden className="option-icon" />
            <span className="min-w-0">
              <strong>
                {option.value === "none" ? noneLabel : option.label}
              </strong>
              <span className="option-description">{option.description}</span>
              {locked && (
                <span className="requirement">
                  <LockKeyhole size={12} />
                  Requires PostgreSQL
                </span>
              )}
            </span>
            <span className="radio-mark" aria-hidden />
          </label>
        );
      })}
    </fieldset>
  );
}
