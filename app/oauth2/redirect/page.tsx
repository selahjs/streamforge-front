import { Suspense } from "react";
import OAuthRedirectHandler from "@/components/auth/OAuthRedirectHandler";

export default function OAuthRedirectPage() {
  return (
    // The Suspense boundary must be OUTSIDE the component using useSearchParams
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg animate-pulse">Initializing secure session...</p>
      </div>
    }>
      <OAuthRedirectHandler />
    </Suspense>
  );
}