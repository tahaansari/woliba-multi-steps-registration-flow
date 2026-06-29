import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import RegistrationLayout from "../layouts/RegistrationLayout";

import { resetRegistration } from "../redux/registrationSlice";

import welcomeImg from "../assets/welcome-img.png";

export default function Welcome() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.registration.user);

  const handleStart = () => {
    dispatch(resetRegistration());
    navigate("/");
  };

  return (
    <RegistrationLayout>
      <div className="w-full flex items-center justify-center">
        <div className="max-w-2xl w-full text-center">
          {/* Illustration */}
          <div className="flex justify-center mb-10">
            <img src={welcomeImg} alt="Welcome" />
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-bold text-[#194B73]">Welcome {user.firstName}!</h1>

          {/* Description */}
          <p className="mt-6 text-xl leading-8 text-[#2F4F6F] max-w-3xl mx-auto">
            Welcome to Woliba! You'll find wellness challenges, fitness and recipe videos, and daily tips to support
            your health goals. Download our iOS or Android app and start your wellbeing journey today.
          </p>

          {/* Button */}
          <button
            className="
              mt-10
              bg-[#E56F79]
              hover:bg-[#d95d68]
              text-white
              font-medium
              rounded-md
              px-14
              py-4
              transition
            "
            onClick={handleStart}
          >
            Let's get Started
          </button>
        </div>
      </div>
    </RegistrationLayout>
  );
}
