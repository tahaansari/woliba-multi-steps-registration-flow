const BASE_URL = import.meta.env.VITE_API_BASE_URL;;


async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  let data;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  console.group("API Request");
  console.log("URL:", `${BASE_URL}${endpoint}`);
  console.log("Status:", response.status);
  console.log("Response:", data);
  console.groupEnd();

  if (!response.ok) {
    const message =
      data?.data?.message ||
      data?.message ||
      data?.error ||
      (Array.isArray(data?.errors) ? data.errors[0] : null) ||
      "Something went wrong.";

    throw new Error(message);
  }

  return data;
}

export const verifyCompany =
  payload =>
    apiRequest(
      "/verify-by-company-name-and-password",
      {
        method: "POST",
        body: JSON.stringify(
          payload
        ),
      }
    );

export const saveUserDetails =
  payload =>
    apiRequest(
      "/save-user-details-and-send-otp",
      {
        method: "POST",
        body: JSON.stringify(
          payload
        ),
      }
    );

export const verifyOtp =
  payload =>
    apiRequest(
      "/verify-otp-for-user-registration",
      {
        method: "POST",
        body: JSON.stringify(
          payload
        ),
      }
    );

export const resendOtp =
  payload =>
    apiRequest(
      "/send-otp-for-user-registration",
      {
        method: "POST",
        body: JSON.stringify(
          payload
        ),
      }
    );

export const getPillars =
  () =>
    apiRequest(
      "/get-wellbeing-pillars/1"
    );

export const getInterests =
  () =>
    apiRequest(
      "/viewWellnessInterest",
      {
        headers: {
          Origin:
            "http://localhost:8000",
          Referer:
            "http://localhost:8000",
        },
      }
    );

export const completeRegistration =
  payload =>
    apiRequest(
      "/user-registration",
      {
        method: "POST",
        body: JSON.stringify(
          payload
        ),
      }
    );