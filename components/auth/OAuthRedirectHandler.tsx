"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { oauthLoginAction } from "@/app/actions/auth";

export default function OAuthRedirectHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const token = searchParams.get("token");
  const username = searchParams.get("username");

  useEffect(() => {
    async function handleToken(jwt: string, user: string) {
      const result = await oauthLoginAction(jwt, user);
      if (result?.success) {
        router.push("/home");
      } else {
        router.push("/login?error=auth_failed");
      }
    }

    if (token && username) {
      handleToken(token, username);
    } else if (!token) {
      // Small delay to ensure params are fully parsed if needed
      router.push("/login?error=no_token");
    }
  }, [token, username, router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-lg animate-pulse">Completing secure login...</p>
    </div>
  );
}