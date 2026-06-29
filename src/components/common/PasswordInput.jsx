import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordInput({
  error,
  ...props
}) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={show ? "text" : "password"}
        className="w-full border rounded-md p-3 pr-12"
      />

      <button
        type="button"
        onClick={() =>
          setShow(!show)
        }
        className="absolute right-4 top-1/2 -translate-y-1/2"
      >
        {show ? (
          <EyeOff size={18} />
        ) : (
          <Eye size={18} />
        )}
      </button>

      {error && (
        <p className="text-red-500 text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}