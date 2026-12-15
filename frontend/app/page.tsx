import { redirect } from "next/navigation";

// "/" has no screen of its own — send people to the dashboard.
export default function Root() {
  redirect("/home");
}
