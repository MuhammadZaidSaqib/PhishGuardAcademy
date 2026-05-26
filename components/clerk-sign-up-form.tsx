import { SignUp } from "@clerk/nextjs";

export function ClerkSignUpForm() {
  return (
    <SignUp
      appearance={{
        elements: {
          rootBox: "mx-auto",
          card: "glass shadow-glow-lg",
        },
      }}
    />
  );
}
