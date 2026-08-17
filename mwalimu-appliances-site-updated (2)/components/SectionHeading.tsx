export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`reveal max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <span className={`eyebrow text-xs font-medium ${light ? "text-gold-300" : "text-gold-600"}`}>
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-navy-800 dark:text-white"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed ${light ? "text-navy-200" : "text-navy-500 dark:text-navy-300"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
