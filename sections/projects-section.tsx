import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { featuredProject, projects } from "@/lib/data";

export function ProjectsSection() {
  const [spotlightProject, ...supportingProjects] = projects;

  return (
    <SectionShell
      id="projects"
      label="Projects"
      title="Selected projects"
      description="A focused look at the systems I've built across commerce, AI workflows, and backend product work."
    >
      <div className="grid gap-6">
        <Reveal>
          <ProjectCard
            name={featuredProject.name}
            tag={featuredProject.tag}
            description={featuredProject.description}
            outcomes={featuredProject.outcomes}
            tech={featuredProject.tech}
            github={featuredProject.github}
            demo={featuredProject.demo}
            demoLabel={featuredProject.demoLabel}
            period={featuredProject.period}
            flow={featuredProject.flow}
            metrics={featuredProject.metrics}
            codeSnippet={featuredProject.codeSnippet}
            featured
          />
        </Reveal>

        {spotlightProject ? (
          <Reveal delay={0.08}>
            <ProjectCard
              name={spotlightProject.name}
              tag={spotlightProject.tag}
              description={spotlightProject.description}
              outcomes={spotlightProject.outcomes}
              tech={spotlightProject.tech}
              github={spotlightProject.github}
              demo={spotlightProject.demo}
              demoLabel={spotlightProject.demoLabel}
              period={spotlightProject.period}
              spotlight
            />
          </Reveal>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2">
          {supportingProjects.map((project, index) => (
            <Reveal key={project.name} delay={0.14 + index * 0.08}>
              <ProjectCard
                name={project.name}
                tag={project.tag}
                description={project.description}
                outcomes={project.outcomes}
                tech={project.tech}
                github={project.github}
                demo={project.demo}
                demoLabel={project.demoLabel}
                period={project.period}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
