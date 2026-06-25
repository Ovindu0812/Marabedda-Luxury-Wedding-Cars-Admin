"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  // In a real app, validate credentials here.
  // For the mock, we just set the cookie.
  const cookieStore = await cookies();
  cookieStore.set("admin_session", "authenticated", { path: "/" });
  
  redirect("/admin");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  
  redirect("/login");
}
