import { AuthForm } from "./AuthForm";
import { ChromeButton } from "./ChromeButton";
import { WorkingPageIllustration } from "./WorkingPageIllustration";

export function LoginSplit() {
  return (
    <main className="login-split">
      <section className="login-split__visual flex flex-col-reverse md:flex-col justify-center gap-8 px-10 py-12 md:px-16">
        <div>
          <h1 className="text-4xl font-semibold tracking-[-0.03em]">
            agent-rag
          </h1>
          <p className="mt-3 max-w-md text-lg">
            It goes back when the evidence isn’t enough.
          </p>
        </div>
        <WorkingPageIllustration />
      </section>
      <section className="login-split__form flex flex-col items-start justify-center px-8 py-12 md:px-12">
        <AuthForm />
        <p className="mt-6 mb-4 text-sm text-[var(--ink)]">or</p>
        <ChromeButton>Continue with Google</ChromeButton>
      </section>
    </main>
  );
}
