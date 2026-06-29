import { Eye, EyeOff, Calendar } from "lucide-react";

import { useState } from "react";
import { useDispatch } from "react-redux";

import DatePicker from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";

import { Controller, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import RegistrationLayout from "../layouts/RegistrationLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

import { credentialsSchema } from "../utils/schemas";

import { setProfile } from "../redux/registrationSlice";
import FormNavigation from "../components/common/FormNavigation";

export default function LoginCredentials() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(credentialsSchema),
  });

  const onSubmit = async (values) => {
    try {
      setLoading(true);

      dispatch(
        setProfile({
          password: values.password,
          birthday: values.birthday.toISOString().split("T")[0],
          phone: values.phone,
          acceptedPrivacyPolicy: values.acceptedTerms,

          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }),
      );

      navigate("/interests");
    } finally {
      setLoading(false);
    }
  };

  return (
    <RegistrationLayout>
      <Card title="Login Credentials">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label>Password</label>

            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                {...register("password")}
                className="w-full border rounded-md p-3 mr-12"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F26B73] hover:text-[#e85a63]"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <p className="text-red-500 text-sm">{errors.password?.message}</p>
          </div>

          <div>
            <label>Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Enter password"
                {...register("confirmPassword")}
                className="w-full border rounded-md p-3 mt-2"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F26B73] hover:text-[#e85a63]"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <p className="text-red-500 text-sm">{errors.confirmPassword?.message}</p>
          </div>

          <div>
            <label>Birthday</label>

            <div className="relative mt-2">
              <Controller
                control={control}
                name="birthday"
                render={({ field }) => (
                  <DatePicker
                    selected={field.value}
                    onChange={field.onChange}
                    placeholderText="Select date of birth [MM/DD/YYYY]"
                    dateFormat="dd/MM/yyyy"
                    className="w-full border rounded-md p-3 pr-12"
                  />
                )}
              />

              <Calendar
                size={20}
                className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#F26B73] hover:text-[#e85a63]"
              />
            </div>

            <p className="text-red-500 text-sm">{errors.birthday?.message}</p>
          </div>

          <div>
            <label>Contact Number</label>

            <input
              {...register("phone")}
              className="w-full border rounded-md p-3 mt-2"
              placeholder="Enter contact number"
            />

            <p className="text-red-500 text-sm">{errors.phone?.message}</p>
          </div>

          <div className="flex gap-2">
            <input type="checkbox" {...register("acceptedTerms")} />

            <label>I agree to Woliba's Terms of Services and Privacy Policy</label>
          </div>

          <p className="text-red-500 text-sm">{errors.acceptedTerms?.message}</p>

          <FormNavigation onNext={handleSubmit(onSubmit)} loading={loading} nextLabel="Next" />
        </form>
      </Card>
    </RegistrationLayout>
  );
}
