import { redirect } from "next/navigation";

// Old links pointed to /projects. The list now lives on the home page.
export default function ProjectsPage() {
  redirect("/#work");
}
