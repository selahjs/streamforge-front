import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token");
  const username = cookieStore.get("username");

  // Server-side protection
  if (!token) {
    redirect("/login");
  }

  return (
    <main className="max-w-4xl mx-auto mt-20 p-6 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight mb-4">
        Dashboard
      </h1>
      <p className="text-xl text-muted-foreground mb-8">
        You are successfully logged into the system.
      </p>

      <div className="bg-white border rounded-xl p-8 shadow-sm inline-block min-w-[300px]">
        <h2 className="text-lg font-semibold mb-4">Account Overview</h2>
        <div className="text-left space-y-2 text-sm text-gray-600 mb-6">
          <p><strong>User:</strong> {username?.value}</p>
          <p><strong>Status:</strong> Active</p>
          <p><strong>Session:</strong> Validated via Spring Boot</p>
        </div>
        
        <form action={logoutAction}>
          <Button variant="outline" className="w-full">
            Sign Out
          </Button>
        </form>
      </div>
    </main>
  );
}