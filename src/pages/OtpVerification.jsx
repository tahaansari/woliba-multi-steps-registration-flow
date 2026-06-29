import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

import RegistrationLayout from "../layouts/RegistrationLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import ErrorAlert from "../components/common/ErrorAlert";

import { setOtpData } from "../redux/registrationSlice";

import { verifyOtp, resendOtp } from "../services/registrationService";
import FormNavigation from "../components/common/FormNavigation";

export default function OtpVerification() {
  const [apiError, setApiError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const [loading, setLoading] = useState(false);

  const [timer, setTimer] = useState(180);

  const inputsRef = useRef([]);

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const updated = [...otp];

    updated[index] = value;

    setOtp(updated);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setApiError("");

      const otpValue = otp.join("");

      // console.log("OTP Token:", otpData.token);
      console.log("OTP Redux:", otpData);

      const response = await verifyOtp({
        otp: otpValue,
        token: otpData.token, // Token received from saveUserDetails
      });

      console.log("Verify OTP Response:", response);

      dispatch(
        setOtpData({
          token: response?.data?.token || otpData.token,
          verified: true,
        }),
      );

      navigate("/credentials");
    } catch (error) {
      setApiError(error.message);

      return;
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      await resendOtp({
        token: otpData.token,
      });

      setTimer(180);

      setApiError("OTP resent successfully");
    } catch (error) {
      setApiError(error.message);
    }
  };

  const minutes = String(Math.floor(timer / 60)).padStart(2, "0");

  const seconds = String(timer % 60).padStart(2, "0");

  const otpData = useSelector((state) => state.registration.otp);

  return (
    <RegistrationLayout>
      <Card title="Input verification code">
        <div className="space-y-8">
          <p className="text-center text-gray-400">
            We’ve sent a 6-digit OTP to your work email Please enter it below to continue.
          </p>

          <div className="flex justify-center gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                value={digit}
                maxLength={1}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-12 h-12 border border-border rounded-md text-center text-xl"
              />
            ))}
          </div>

          <div className="text-center">
            {timer > 0 ? (
              <p className="text-sm text-gray-500">
                Resend OTP in {minutes}:{seconds}
              </p>
            ) : (
              <button onClick={handleResend} className="text-[#DA6C74] font-medium">
                Resend OTP
              </button>
            )}
          </div>

          <ErrorAlert message={apiError} />

          <FormNavigation onNext={handleSubmit} loading={loading} nextLabel="Submit" />
        </div>
      </Card>
    </RegistrationLayout>
  );
}
