import RegistrationLayout from "../layouts/RegistrationLayout";

export default function LoaderScreen() {
  return (
    <RegistrationLayout>
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6" />

        <h2 className="text-2xl font-bold text-[#1E4B74]">
          Creating your
          account...
        </h2>
      </div>
    </RegistrationLayout>
  );
}