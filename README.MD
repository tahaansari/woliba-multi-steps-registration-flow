# Woliba Multi-Step Registration Flow

A responsive multi-step registration application built with **React**, implementing the complete registration workflow based on the provided design and API integration..

## Live Demo

**Application:**
https://woliba-multi-steps-registration-flo.vercel.app/

## GitHub Repository

https://github.com/tahaansari/woliba-multi-steps-registration-flow

---

## Features

- Company Verification
- User Registration
- OTP Verification
- Profile Details
- Wellness Interests Selection
- Wellbeing Pillars Selection
- Complete Registration Flow
- Responsive Design
- Form Validation using React Hook Form & Zod
- Redux Toolkit for State Management
- API Integration
- Loading States
- Inline API Error Handling
- Reusable Components
- Environment Variable Support for API Configuration

---

## Tech Stack

- React
- Vite
- React Router DOM
- Redux Toolkit
- React Hook Form
- Zod
- Tailwind CSS
- React DatePicker
- Lucide React

---

## Folder Structure

```
src
├── assets
├── components
│   ├── common
│   └── layout
├── layouts
├── pages
├── redux
├── routes
├── services
├── utils
└── App.jsx
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/tahaansari/woliba-multi-steps-registration-flow.git
```

Navigate to the project

```bash
cd woliba-multi-steps-registration-flow
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

---

## Production Build

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

## Environment Variables

Create a `.env` file in the project root.

```
VITE_API_BASE_URL=https://dev.api.woliba.io/v1
```

---

## Validation

The application includes:

- Client-side validation using React Hook Form & Zod
- Inline validation messages
- API error handling
- Required field validation
- OTP validation
- Wellness Interests validation
- Wellbeing Pillars selection validation (exactly 3)

---

## Reusable Components

- RegistrationLayout
- Card
- FormNavigation
- Button
- ErrorAlert

---

## Design Highlights

- Fully responsive UI
- Component-based architecture
- Consistent styling using Tailwind CSS
- Reusable form components
- Accessible form controls
- Loading indicators
- Clean error handling

---

## Notes

- API base URL is configured using environment variables.
- The application follows React component best practices.
- Code is organized for readability, scalability, and maintainability.

---

## Author

**Taha Ansari**

Senior Frontend Developer
