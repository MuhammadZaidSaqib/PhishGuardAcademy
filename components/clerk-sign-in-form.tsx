import { SignIn } from "@clerk/nextjs";

export function ClerkSignInForm() {
  return (
    <SignIn
      appearance={{
        elements: {
          rootBox: "mx-auto",
          card: "glass shadow-glow-lg",
        },
      }}
    />
  );
}
