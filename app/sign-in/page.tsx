import SignInForm from "@/components/SignInForm";

export default function SignInPage() {
  return (
    <div className="auth-split">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/photos/signin-side.jpg" alt="" />
      <div className="auth-panel">
        <SignInForm />
      </div>
    </div>
  );
}
