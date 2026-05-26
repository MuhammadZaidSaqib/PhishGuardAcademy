/** Returns true when real Clerk API keys are configured (not placeholders). */
export function isClerkConfigured(): boolean {
  const key = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ?? "";
  return (
    key.startsWith("pk_") &&
    !key.includes("your_publishable_key") &&
    key.length > 20
  );
}
