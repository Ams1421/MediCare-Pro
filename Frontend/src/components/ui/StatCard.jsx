import { isValidElement } from "react";

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  iconBg = "bg-blue-600",
  trend,
}) {
  const renderIcon = () => {
    if (!icon) {
      return null;
    }

    // If icon is already JSX:
    // icon={<FiUsers size={26} />}
    if (isValidElement(icon)) {
      return icon;
    }

    // If icon is a component:
    // icon={FiUsers}
    if (typeof icon === "function") {
      const Icon = icon;
      return <Icon size={24} />;
    }

    return null;
  };

  return (
    <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Top Section */}
      <div className="flex items-start justify-between gap-4">
        {/* Text */}
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h2 className="mt-2 text-4xl font-bold text-slate-900">
            {value}
          </h2>
        </div>

        {/* Icon */}
        {icon && (
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white ${iconBg}`}
          >
            {renderIcon()}
          </div>
        )}
      </div>

      {/* Bottom Section */}
      {(subtitle || trend !== undefined) && (
        <div className="mt-6 flex items-center justify-between gap-3">
          {/* Subtitle */}
          {subtitle ? (
            <p className="min-w-0 text-sm text-slate-500">
              {subtitle}
            </p>
          ) : (
            <span />
          )}

          {/* Trend */}
          {trend !== undefined &&
            trend !== null &&
            trend !== "" && (
              <span className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-600">
                ▲ {trend}
              </span>
            )}
        </div>
      )}
    </div>
  );
}