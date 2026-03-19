import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import { featuredProject } from "@/lib/data";

export function FeaturedProjectSection() {
  return (
    <SectionShell
      id="featured-project"
      label="Featured Project"
      title="Smart-Retail - Native Commerce SDK for Android"
      description="A featured, production-focused SDK that keeps users inside the app and removes the conversion loss of mobile web redirects."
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
            flow={featuredProject.flow}
            metrics={featuredProject.metrics}
            codeSnippet={featuredProject.codeSnippet}
            featured
          />
        </Reveal>
      </div>
    </SectionShell>
  );
}

