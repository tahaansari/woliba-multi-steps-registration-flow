import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

export default function FormNavigation({
  onNext,
  loading = false,
  nextLabel = "Next",
  showBack = true,
  disableNext = false,
}) {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="flex justify-center items-center gap-6 pt-8 border-t border-gray-200">
      {showBack && (
        <button
          type="button"
          onClick={handleBack}
          className="group flex-1 rounded-md border border-primary bg-white text-secondary text-md font-medium flex items-center justify-center gap-2 transition-all duration-200 max-w-50
    h-12"
        >
          <ChevronLeft
            size={30}
            className="text-primary transition-transform duration-200 group-hover:-translate-x-1"
          />
          Back
        </button>
      )}

      <button
        type="button"
        onClick={onNext}
        disabled={loading || disableNext}
        className="flex-1 rounded-md bg-[#F26B73] text-white text-md font-medium transition-all duration-200  disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed max-w-50
    h-12"
      >
        {loading ? "Loading..." : nextLabel}
      </button>
    </div>
  );
}