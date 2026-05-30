import { IccsLogo } from "@/components/ui/IccsLogo";
import { cn } from "@/lib/utils";

const ICCS_URL = "https://www.iccsglobal.org/";

interface IccsAffiliationProps {
  className?: string;
  centered?: boolean;
  showCaption?: boolean;
}

export function IccsAffiliation({
  className,
  centered = false,
  showCaption = true,
}: IccsAffiliationProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3",
        centered && "justify-center",
        className
      )}
    >
      <a
        href={ICCS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 transition opacity-90 hover:opacity-100"
        aria-label="ICCS Global — International Center for Cultural Studies"
      >
        <IccsLogo height={36} />
      </a>
      {showCaption && (
        <p className="text-sm text-charcoal-700">
          Affiliated with{" "}
          <a
            href={ICCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-forest-800 underline"
          >
            ICCS Global
          </a>{" "}
          — International Center for Cultural Studies · 501(c)(3) through ICCS USA
        </p>
      )}
    </div>
  );
}

export function IccsFooterLink() {
  return (
    <a
      href={ICCS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-block"
      aria-label="Visit ICCS Global website"
    >
      <IccsLogo height={32} />
      <span className="mt-2 block text-xs text-sand-200">Parent organization: ICCS Global</span>
    </a>
  );
}
