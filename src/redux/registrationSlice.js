import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  company: {
    id: null,
    companyName: "",
  },

  user: {
    email: "",
    firstName: "",
    lastName: "",
    userType: "",
  },

  otp: {
    token: "",
    verified: false,
  },

  profile: {
    password: "",
    birthday: "",
    phone: "",
    acceptedPrivacyPolicy: false,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  },

  interests: [],

  pillars: [],

  registrationComplete: false,
};

const registrationSlice = createSlice({
  name: "registration",

  initialState,

  reducers: {

    setCompany: (state, action) => {
      state.company = action.payload;
    },

    setUser: (state, action) => {
      state.user = action.payload;
    },

    setOtpData: (state, action) => {
      state.otp = action.payload;
    },

    setProfile: (state, action) => {
      state.profile = action.payload;
    },

    setInterests: (state, action) => {
      state.interests = action.payload;
    },

    setPillars: (state, action) => {
      state.pillars = action.payload;
    },

    setRegistrationComplete: (
      state,
      action
    ) => {
      state.registrationComplete =
        action.payload;
    },
    resetRegistration: () => initialState,
  },
});

export const {
  setCompany,
  setUser,
  setOtpData,
  setProfile,
  setInterests,
  setPillars,
  setRegistrationComplete,
  resetRegistration
} = registrationSlice.actions;

export default registrationSlice.reducer;