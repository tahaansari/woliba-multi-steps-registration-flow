export default function Input({
  label,
  error,
  ...props
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-[#1E4B74]">
        {label}
      </label>

      <input
        {...props}
        className="w-full h-12 px-4 border border-gray-300 rounded-md outline-none focus:border-primary"
      />

      {error && (
        <p className="text-red-500 text-sm">
          {error}
        </p>
      )}
    </div>
  );
}