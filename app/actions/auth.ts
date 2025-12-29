"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { LoginSchema, RegisterSchema } from "../lib/schemas";

export async function loginAction(prevState: any, formData: FormData) {
  const data = Object.fromEntries(formData);
  const validated = LoginSchema.safeParse(data);

  if (!validated.success) {
    return { error: "Invalid fields" };
  }

  // Call your Spring Boot API
  const response = await fetch(`${process.env.NEXT_PUBLIC_SPRING_BOOT_URL}/api/v1/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(validated.data),
  });

  const result = await response.json();

  if (!response.ok) {
    return { error: result.message || "Login failed" };
  }

  // Store JWT in an HttpOnly cookie
  const cookieStore = await cookies();
  cookieStore.set("token", result.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 1 day
  });

  cookieStore.set("username", result.username, {
    httpOnly: false, // THIS IS THE KEY: React can read this
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
  });

  redirect("/home");
}

export async function registerAction(prevState: any, formData: FormData) {
    const data = Object.fromEntries(formData);
    const validated = RegisterSchema.safeParse(data);
  
    if (!validated.success) {
      return { error: "Please check your inputs." };
    }
  
    const response = await fetch(`${process.env.NEXT_PUBLIC_SPRING_BOOT_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validated.data),
    });
  
    if (!response.ok) {
      const result = await response.json();
      return { error: result.message || "Registration failed" };
    }
  
    // After successful registration, send them to login
    redirect("/login?registered=true");
  }
  
  export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete("token");
    redirect("/login");
  }

  // Add this to your existing loginAction / registerAction file
export async function oauthLoginAction(token: string, username: string) {
    try {
      const cookieStore = await cookies();
      
      // 1. Secure Token (Hidden from JS)
    cookieStore.set("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24,
      });
  
      // 2. Public Username (Accessible by JS for UI)
      cookieStore.set("username", username, {
        httpOnly: false, // THIS IS THE KEY: React can read this
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24,
      });
  
      return { success: true };
    } catch (error) {
      return { success: false };
    }
  }