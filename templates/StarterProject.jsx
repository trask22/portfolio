// Copy this file to src/components/projects/ and rename it for the project.
// Example: RobotWristProject.jsx. Update the component name and export.
import ProjectPageTemplate from "../project-template/ProjectPageTemplate";
import ProjectHero from "../project-template/ProjectHero";
import ProjectSection from "../project-template/ProjectSection";
import TextMediaSplit from "../project-template/TextMediaSplit";
import MediaFrame from "../project-template/MediaFrame";
import MediaGrid from "../project-template/MediaGrid";
import FeatureLayout from "../project-template/FeatureLayout";
import ContributionGrid from "../project-template/ContributionGrid";
import ResourceGrid from "../project-template/ResourceGrid";

// Vite supplies the configured base URL (currently /portfolio/).
// Change projectFolder to match the actual public/media subfolder.
const projectFolder = "project-folder";
const media = (filename) => `${import.meta.env.BASE_URL}media/${projectFolder}/${filename}`;

function StarterProject() {
  return (
    <ProjectPageTemplate
      title="Project Title"
      category="Category"
      status="In Progress"
      year="2026"
      tileImage={`${import.meta.env.BASE_URL}media/placeholder.png`}
    >
      {/* HERO: replace sample filenames with actual assets. */}
      <ProjectHero columns={2}>
        <MediaFrame src={media("hero-1.png")} alt="First project view" />
        <MediaFrame src={media("hero-2.png")} alt="Second project view" />
      </ProjectHero>

      <ProjectSection title="Overview">
        <TextMediaSplit media={
          <MediaFrame src={media("overview.gif")} alt="Project motion demonstration" className="overview-gif" />
        }>
          <p>{/* Brief project overview. */}</p>
        </TextMediaSplit>
      </ProjectSection>

      {/* OPTIONAL: remove any unused sections. */}
      <ProjectSection title="My Contributions">
        <ContributionGrid contributions={["Contribution 1", "Contribution 2"]} />
      </ProjectSection>

      <ProjectSection title="Technical Details">
        <FeatureLayout columns="3fr 2fr"
          left={<>
            <p>{/* Short technical description. */}</p>
            <MediaFrame src={media("cad-1.png")} alt="CAD model" />
          </>}
          right={<MediaFrame src={media("cad-2.png")} alt="Detailed CAD view" />}
        />
        <MediaGrid columns={3}>
          <MediaFrame src={media("prototype-1.png")} alt="Prototype view 1" />
          <MediaFrame src={media("prototype-2.png")} alt="Prototype view 2" />
          <MediaFrame src={media("prototype-3.png")} alt="Prototype view 3" />
        </MediaGrid>
      </ProjectSection>

      <ProjectSection title="Results">
        <p>{/* Brief result or outcome. */}</p>
        <MediaGrid columns={2}>
          <MediaFrame src={media("result-1.png")} alt="Result view 1" />
          <MediaFrame src={media("result-2.png")} alt="Result view 2" />
        </MediaGrid>
      </ProjectSection>

      <ProjectSection title="Resources">
        <ResourceGrid resources={[
          { title: "Report", href: media("report.pdf"), preview: media("report-preview.png") },
          { title: "Demonstration", href: media("demo.mp4"), preview: media("demo-preview.gif") }
        ]} />
      </ProjectSection>
    </ProjectPageTemplate>
  );
}

export default StarterProject;
