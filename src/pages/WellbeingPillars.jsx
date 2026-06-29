import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";

import RegistrationLayout from "../layouts/RegistrationLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import FormNavigation from "../components/common/FormNavigation";

import { setPillars } from "../redux/registrationSlice";

import { getPillars, completeRegistration } from "../services/registrationService";
import { useNavigate } from "react-router-dom";
import ErrorAlert from "../components/common/ErrorAlert";

export default function WellbeingPillars() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [apiError, setApiError] = useState("");

  const registration = useSelector((state) => state.registration);

  const [pillars, setPillarData] = useState([]);

  const [selected, setSelected] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPillars();
  }, []);

  const loadPillars = async () => {
    const response = await getPillars();
    setPillarData(response.data);
  };

  const togglePillar = (id) => {
    if (selected.includes(id)) {
      setSelected((prev) => prev.filter((item) => item !== id));
      return;
    }

    if (selected.length === 3) return;

    setSelected((prev) => [...prev, id]);
  };

  const handleSubmit = async () => {
    const payload = {
      company_id: registration.company.id,

      email: registration.user.email,

      fname: registration.user.firstName,

      lname: registration.user.lastName,

      password: registration.profile.password,

      birthday: registration.profile.birthday,

      phone_number: registration.profile.phone,

      token: registration.otp.token,

      areas_of_interest: registration.interests,

      wellbeing_pillars: selected,

      accepted_privacy_policy: registration.profile.acceptedPrivacyPolicy,

      time_zone: registration.profile.timeZone,

      user_type: registration.user.userType,
    };
    console.log("HANDLE SUBMIT CALLED");
    if (selected.length !== 3) {
      setApiError("Please select exactly 3 wellbeing pillars.");
      return;
    }

    setApiError("");

    try {
      console.log("Step 6 Start");

      setLoading(true);

      dispatch(setPillars(selected));

      navigate("/welcome");

      console.log("Calling registration");

      console.log(payload);

      const result = await completeRegistration(payload);

      console.log("Registration Success", result);

      navigate("/welcome");
    } catch (error) {
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <RegistrationLayout>
      <Card title="Select any 3 well-being pillars goal you want to achieve" maxWidth="max-w-6xl">
        <div className="space-y-8 px-4 pb-2">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pillars.map((pillar) => {
              const checked = selected.includes(pillar.id);

              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => togglePillar(pillar.id)}
                  className={`
          text-left
          p-5
          rounded-lg
          border
          transition-all
          duration-200
          hover:shadow-md
          ${checked ? "border-primary bg-[#FFF8F8]" : "border-gray-200 bg-white"}
        `}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`
              mt-1
              w-5
              h-5
              rounded
              border
              flex
              items-center
              justify-center
              ${checked ? "bg-primary border-primary" : "border-gray-400"}
            `}
                    >
                      {checked && (
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#1D4D6B]">{pillar.pillar_title}</h3>

                      <p className="text-sm text-gray-400 mt-1">{pillar.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <ErrorAlert message={apiError} />

          <div className="pt-6">
            <FormNavigation
              onBack={() => navigate(-1)}
              onNext={handleSubmit}
              loading={loading}
              nextLabel="Done"
              disableNext={selected.length !== 3}
            />
          </div>
        </div>
      </Card>
    </RegistrationLayout>
  );
}
