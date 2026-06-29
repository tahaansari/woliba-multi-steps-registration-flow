export default function Card({
  title,
  children,
  maxWidth = "max-w-[520px]",
}) {
  return (
    <div
      className={`w-full ${maxWidth} bg-white border border-gray-100 rounded-2xl shadow-sm px-4 py-6`}
    >
      {title && (
        <h1 className="text-center text-[22px] md:text-[32px] font-bold text-secondary mb-4">
          {title}
        </h1>
      )}

      {children}
    </div>
  );
}