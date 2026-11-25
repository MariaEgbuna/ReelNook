import AuthForm from "@/components/AuthForm";
import AuthShell from "@/components/AuthShell";

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Save movies to watch later and keep track of what you've seen."
    >
      <AuthForm mode="sign-up" />
    </AuthShell>
  );
}