import { projects } from "@/lib/data";
import { ProjectList } from "@/components/project-list";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";

export function Projects() {
  return (
    <Section id="work">
      <SectionHeading label="Selected Work" count={projects.length} />
      <div className="mt-8">
        <ProjectList projects={projects} />
      </div>
    </Section>
  );
}
