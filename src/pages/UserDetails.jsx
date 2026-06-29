import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import RegistrationLayout from "../layouts/RegistrationLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

import { userDetailsSchema } from "../utils/schemas";
import { useNavigate } from "react-router-dom";
import ErrorAlert from "../components/common/ErrorAlert";

import { setUser, setOtpData } from "../redux/registrationSlice";

import { saveUserDetails } from "../services/registrationService";

export default function UserDetails() {
  const [apiError, setApiError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const company = useSelector((state) => state.registration.company);

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(userDetailsSchema),
  });

  const onSubmit = async (values) => {
    try {
      setLoading(true);
      setApiError("");

      const response = await saveUserDetails({
        company_id: company.id,
        mail: values.email,
        fname: values.firstName,
        lname: values.lastName,
      });

      dispatch(
        setUser({
          email: values.email,
          firstName: values.firstName,
          lastName: values.lastName,
          userType: 1,
        }),
      );

      dispatch(
        setOtpData({
          token: response.data.token,
          verified: false,
        }),
      );

      navigate("/otp");
    } catch (error) {
      setApiError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <RegistrationLayout>
      <Card title="Registration">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label>Email ID</label>

            <input {...register("email")} className="w-full border p-3 rounded-md mt-2" placeholder="Enter Email" />

            <p className="text-red-500 text-sm">{errors.email?.message}</p>
          </div>

          <div>
            <label>First Name</label>

            <input
              {...register("firstName")}
              className="w-full border p-3 rounded-md mt-2"
              placeholder="Enter First Name"
            />

            <p className="text-red-500 text-sm">{errors.firstName?.message}</p>
          </div>

          <div>
            <label>Last Name</label>

            <input
              {...register("lastName")}
              className="w-full border p-3 rounded-md mt-2"
              placeholder="Enter Last Name"
            />

            <p className="text-red-500 text-sm">{errors.lastName?.message}</p>
          </div>

          <div>
            <label>Company Name</label>

            <input
              value={company.companyName}
              readOnly
              className="w-full border p-3 rounded-md mt-2 bg-gray-100 opacity-50 pointer-events-none"
            />
          </div>

          <ErrorAlert message={apiError} />

          <Button loading={loading}>Verify Email</Button>
        </form>
      </Card>
    </RegistrationLayout>
  );
}
