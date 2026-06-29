import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import RegistrationLayout from "../layouts/RegistrationLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

import { useNavigate } from "react-router-dom";

import { ChevronDown, ChevronUp } from "lucide-react";
import FormNavigation from "../components/common/FormNavigation";
import ErrorAlert from "../components/common/ErrorAlert";

import { getInterests } from "../services/registrationService";

import { setInterests } from "../redux/registrationSlice";

export default function WellnessInterests() {
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [openCategory, setOpenCategory] = useState("");

  const [loading, setLoading] = useState(true);

  const [interests, setInterestData] = useState([]);

  const [selected, setSelected] = useState([]);

  useEffect(() => {
    loadInterests();
  }, []);

  const loadInterests = async () => {
    try {
      const response = await getInterests();

      const data = response.data[0];

      setInterestData(data);

      if (data.length) {
        setOpenCategory(data[0].interest_type);
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleInterest = (id) => {
    setApiError("");

    setSelected((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }

      return [...prev, id];
    });
  };

  const grouped = interests.reduce((acc, interest) => {
    const category = interest.interest_type;

    if (!acc[category]) {
      acc[category] = [];
    }

    acc[category].push(interest);

    return acc;
  }, {});

  const handleContinue = () => {
    if (selected.length === 0) {
      setApiError("Please select at least one wellness interest.");
      return;
    }

    setApiError("");

    dispatch(setInterests(selected));

    navigate("/pillars");
  };

  return (
    <RegistrationLayout>
      <Card title="Select all wellness interests that apply — at least one is required." maxWidth="max-w-6xl">
        <div className="space-y-2 px-4 pb-2">
          {loading && <p>Loading...</p>}

          {!loading &&
            Object.entries(grouped).map(([category, items]) => {
              const isOpen = openCategory === category;

              return (
                <div key={category} className="border-b border-gray-100 py-4">
                  <button
                    type="button"
                    onClick={() => setOpenCategory(isOpen ? "" : category)}
                    className="w-full flex items-center justify-between"
                  >
                    <h3 className="text-gray-500 text-lg font-medium">{category}</h3>

                    {isOpen ? (
                      <ChevronUp size={18} className="text-[#DA6C74]" />
                    ) : (
                      <ChevronDown size={18} className="text-[#DA6C74]" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="flex flex-wrap gap-3 mt-5">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleInterest(item.id)}
                          className={`
                rounded-full
                px-4
                py-2
                text-sm
                border
                transition-all
                duration-200
                shadow-sm
                hover:shadow-md
                ${
                  selected.includes(item.id)
                    ? "bg-primary border-primary text-white"
                    : "bg-white border-gray-200 text-secondary"
                }
              `}
                        >
                          {item.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

          <ErrorAlert message={apiError} />

          <div className=" pt-8">
            <FormNavigation onBack={() => navigate(-1)} onNext={handleContinue} nextLabel="Next" />
          </div>
        </div>
      </Card>
    </RegistrationLayout>
  );
}
