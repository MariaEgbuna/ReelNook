import AuthForm from "@/components/AuthForm";
import AuthShell from "@/components/AuthShell";

export default function SignInPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to see your watchlist."
    >
      <AuthForm mode="sign-in" />
    </AuthShell>
  );
}