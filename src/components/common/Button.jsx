export default function Button({
  children,
  loading,
  disabled,
  ...props
}) {
  return (
    <div className="flex flex-col items-center">
    <button
      disabled={
        disabled || loading
      }
      {...props}
      className="
          cursor-pointer
    w-full
    max-w-50
    h-12
    rounded-sm
    py-3
    font-medium
    text-white
    bg-primary
    transition
    hover:bg-primary-hover
    disabled:bg-gray-300
    disabled:cursor-not-allowed
  "
      // className="w-full h-12 rounded-md bg-primary text-white font-medium disabled:opacity-50"
    >
      {loading
        ? "Please wait..."
        : children}
    </button>
    </div>
  );
}