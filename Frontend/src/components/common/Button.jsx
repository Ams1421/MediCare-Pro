export default function Button({
  children,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        px-5 py-2.5
        rounded-xl
        bg-blue-600
        hover:bg-blue-700
        text-white
        font-medium
        transition-all
        duration-300
        shadow-sm
        hover:shadow-md
        ${className}
      `}
    >
      {children}
    </button>
  );
}