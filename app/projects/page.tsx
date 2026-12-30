import type { Metadata } from "next";
import ArchivePage from "@/app/components/ArchivePage";
import { projects } from "@/app/data/projects";

export const metadata: Metadata = {
  title: "All projects | Abhiroop Mukherjee",
  description:
    "Projects by Abhiroop Mukherjee, spanning AI tools, web apps, C++ experiments, and computer science coursework.",
  alternates: {
    canonical: "https://abhiroop.dev/projects",
  },
};

export default function Projects() {
  return (
    <ArchivePage title="All projects" timelineLabel="Project timeline" entries={projects} />
  );
}
