import { redirect } from "next/navigation";
import { getIsAdmin } from "@/lib/admin";
import AdminClient from "./AdminClient";

export default async function AdminPage() {
  const isAdmin = await getIsAdmin();

  if (!isAdmin) {
    redirect("/");
  }

  return <AdminClient />;
}