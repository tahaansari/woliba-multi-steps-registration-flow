import { useState } from "react";
import { useDispatch } from "react-redux";

import RegistrationLayout from "../layouts/RegistrationLayout";
import Card from "../components/common/Card";

import { Eye, EyeOff } from "lucide-react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { companySchema } from "../utils/schemas";
import { useNavigate } from "react-router-dom";
import ErrorAlert from "../components/common/ErrorAlert";
import Button from "../components/common/Button";

import { verifyCompany } from "../services/registrationService";

import { setCompany } from "../redux/registrationSlice";

export default function CompanyVerification() {
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(companySchema),
  });

  const onSubmit = async (values) => {
    setApiError("");

    try {
      setLoading(true);

      const response = await verifyCompany({
        company_name: values.companyName,
        password: values.password,
      });

      const company = response.data[0];

      dispatch(
        setCompany({
          id: company.id,
          companyName: company.company_name,
        }),
      );

      navigate("/user");
    } catch (error) {
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const [showPassword, setShowPassword] = useState(false);

  return (
    <RegistrationLayout>
      <Card title="Registration">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label>Company Name</label>

            <input
              {...register("companyName")}
              placeholder="Enter Company Name"
              className={`w-full rounded-md p-3 mt-2 border ${
                errors.companyName ? "border-red-500" : "border-gray-300"
              }`}
            />

            <p className="text-red-500 text-sm">{errors.companyName?.message}</p>
          </div>

          <div>
            <label>Company Password</label>

            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                {...register("password")}
                placeholder="Enter Company Password"
                className={`w-full rounded-md p-3 border ${errors.password ? "border-red-500" : "border-gray-300"}`}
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

          <ErrorAlert message={apiError} />

          <hr className="opacity-10" />

          <Button loading={loading}>Next</Button>
        </form>
      </Card>
    </RegistrationLayout>
  );
}
