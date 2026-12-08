export default function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className = "",
}) {
  const alignClass = {
    center: "text-center",
    left: "text-left",
    right: "text-right",
  }[align];

  return (
    <div className={`${alignClass} ${className}`}>
      {badge && (
        <p className="text-[#C9A84C] text-xs tracking-widest uppercase mb-3">
          {badge}
        </p>
      )}
      <h2 className="text-lg md:text-4xl font-black text-white">{title}</h2>
      {subtitle && (
        <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed mt-3">
          {subtitle}
        </p>
      )}
    </div>
  );
}
