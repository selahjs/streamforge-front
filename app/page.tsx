import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function RootPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  // Server-side protection
  if (token) {
    redirect("/home");
  } else{
    redirect("/login");
  }
  // If user hits "localhost:3000/", send them to "/login"
}