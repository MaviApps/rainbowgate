import { festive } from "@/lib/festive";

/**
 * Small gold ornament (rule · star · rule) used under section headings.
 * Shown only during the festive season.
 */
export default function StarDivider({
  className = "",
  align = "left",
}: {
  className?: string;
  align?: "left" | "center";
}) {
  if (!festive.enabled) return null;
  return (
    <div
      aria-hidden="true"
      className={`mt-5 flex items-center gap-3 ${align === "center" ? "justify-center" : ""} ${className}`}
    >
      <span className="h-px w-10 bg-[linear-gradient(90deg,transparent,#c9a961)]" />
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#c9a961]" fill="currentColor">
        <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
      </svg>
      <span className="h-px w-10 bg-[linear-gradient(90deg,#c9a961,transparent)]" />
    </div>
  );
}
