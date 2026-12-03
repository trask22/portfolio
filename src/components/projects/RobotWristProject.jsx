import { useState } from "react";
import ProjectPageTemplate from "../project-template/ProjectPageTemplate";
import ProjectSection from "../project-template/ProjectSection";
import TextMediaSplit from "../project-template/TextMediaSplit";
import ProjectHero from "../project-template/ProjectHero";
import MediaFrame from "../project-template/MediaFrame";
import FeatureLayout from "../project-template/FeatureLayout";
import MediaGrid from "../project-template/MediaGrid";
import ResourceGrid from "../project-template/ResourceGrid";
import projects from "../../data/projects";
import "../../styles/robotWrist.css";

const media = (filename) =>
  `${import.meta.env.BASE_URL}media/robotwrist/${filename}`;

// Windows Explorer hides extensions in the supplied media screenshot.
// Update these lists if your actual filenames use a different extension.
const imageFiles = {
  cad1: ["cad1.png", "cad1.jpg", "cad1.jpeg", "cad1.webp"],
  cad2: ["cad2.png", "cad2.jpg", "cad2.jpeg", "cad2.webp"],
  cad3: ["cad3.png", "cad3.jpg", "cad3.jpeg", "cad3.webp"],
  cad4: ["cad4.png", "cad4.jpg", "cad4.jpeg", "cad4.webp"],
  pic1: ["pic1.jpg", "pic1.png", "pic1.jpeg", "pic1.webp"],
  pic2: ["pic2.jpg", "pic2.png", "pic2.jpeg", "pic2.webp"],
  pic3: ["pic3.jpg", "pic3.png", "pic3.jpeg", "pic3.webp"],
};

// Reuse MediaFrame; preserve the frame if a file has not been added yet.
function WristMedia({ name, alt, aspectRatio, fit = "contain" }) {
  const candidates = imageFiles[name] ?? [`${name}.gif`];
  const [attempt, setAttempt] = useState(0);

  if (attempt >= candidates.length) {
    return (
      <div
        className="project-media-frame wrist-media-pending"
        style={{ aspectRatio }}
        role="img"
        aria-label={`${alt} — media unavailable`}
      >
        <span>{name} — media pending</span>
      </div>
    );
  }

  return (
    <MediaFrame
      key={candidates[attempt]}
      src={media(candidates[attempt])}
      alt={alt}
      aspectRatio={aspectRatio}
      fit={fit}
      onError={() => setAttempt((current) => current + 1)}
    />
  );
}

function RobotWristProject() {
  const { title, category, status, year, tileImage } = projects.robotWrist;

  return (
    <ProjectPageTemplate
      title={title}
      category={category}
      status={status}
      year={year}
      tileImage={tileImage}
    >
      {/* 2 — HERO */}
      <ProjectHero
        columns="minmax(0, 6fr) minmax(0, 7fr)"
        gap="0.5rem"
      >
        <MediaFrame
          src={media("gif1.gif")}
          alt="Animated angled view of the robotic end effector"
          aspectRatio="1 / 1"
          fit="contain"
        />
        <MediaFrame
          src={media("gif2.gif")}
          alt="Animated front view of the robotic end effector"
          aspectRatio="7 / 6"
          fit="cover"
        />
      </ProjectHero>

      {/* 3 — OVERVIEW */}
      <ProjectSection title="Overview">
        <TextMediaSplit
          media={
            <MediaFrame
              src={media("gif3.gif")}
              alt="Robotic wrist and end effector demonstration on the workbench"
              className="overview-gif"
            />
          }
        >
          {/* Temporary copy for layout testing; replace with final project text. */}
          <p>
            [Overview placeholder] Introduce the 3 DoF wrist and end effector,
            the purpose of the project, and the intended application. Briefly
            explain the engineering problem and the design requirements that
            shaped the development of the system.
          </p>

          <br />

          <p>
            [Development placeholder] Summarize the design approach, the wrist
            and gripper mechanisms, and your individual contributions. Describe
            the progression from initial CAD concepts to physical prototypes and
            testing. The accompanying animation provides a visual introduction
            to the project before the detailed engineering development and
            results presented below.
          </p>
        </TextMediaSplit>
      </ProjectSection>
      <div className="robot-wrist-details">
        {/* 4 — TECHNICAL DETAILS */}
        <ProjectSection title="Technical Details">
          <FeatureLayout
            className="project-feature-layout wrist-end-effector"
            columns="minmax(0, 5fr) minmax(0, 3fr)"
            gap="1rem"
            left={
              <>
                <p className="wrist-copy">
                  <strong>End Effector:</strong> [Placeholder] Explain the
                  gripper design, its mechanism and design constraints.
                  Describe the CAD development and how the design fits the
                  intended application, including your contributions.
                </p>
                <WristMedia name="pic1" alt="Team working on the robotic system" aspectRatio="3 / 2" fit="cover" />
              </>
            }
            right={
              <>
                <WristMedia name="cad1" alt="End effector CAD model" aspectRatio="6 / 5" />
                <WristMedia name="cad2" alt="Alternate end effector CAD view" aspectRatio="12 / 13" />
              </>
            }
          />

          {/* 4b — END EFFECTOR PROTOTYPE DEVELOPMENT */}
          <p className="wrist-copy">
            <strong>End Effector Prototype Development:</strong> [Placeholder]
            Describe the prototype iterations, how the gripper was assembled and
            tested, and what you learned from the development process.
          </p>
          <MediaGrid columns="minmax(0, 13fr) minmax(0, 14fr) minmax(0, 14fr)" gap="0.75rem">
            <WristMedia name="gif4" alt="First end effector prototype demonstration" aspectRatio="13 / 20" fit="cover" />
            <WristMedia name="gif5" alt="Second end effector prototype demonstration" aspectRatio="14 / 20" fit="cover" />
            <WristMedia name="gif6" alt="End effector testing on the workbench" aspectRatio="14 / 20" fit="cover" />
          </MediaGrid>

          {/* 4c — WRIST DEVELOPMENT */}
          <p className="wrist-copy">
            <strong>Wrist:</strong> [Placeholder] Describe the wrist mechanism,
            its design objectives, and the engineering decisions that informed
            its development.
          </p>
          <MediaGrid columns="minmax(0, 1fr) minmax(0, 1.05fr)" gap="0.75rem">
            <WristMedia name="gif7" alt="Animated CAD view of the wrist mechanism" aspectRatio="1 / 1" fit="cover" />
            <WristMedia name="gif8" alt="Alternate animated CAD view of the wrist mechanism" aspectRatio="1.05 / 1" fit="cover" />
          </MediaGrid>

          {/* 4d — FINAL ASSEMBLY */}
          <p className="wrist-copy">
            [Placeholder] Explain how the wrist and end effector integrate into
            the final arm assembly, and describe the completed design.
          </p>
          <MediaGrid columns={2} gap="0.75rem">
            <WristMedia name="cad3" alt="Final robotic arm assembly CAD view" aspectRatio="5 / 3" />
            <WristMedia name="cad4" alt="Alternate final robotic arm assembly CAD view" aspectRatio="5 / 3" />
          </MediaGrid>
        </ProjectSection>

        {/* 5 — RESULTS */}
        <ProjectSection title="Results">
          <p className="wrist-copy">
            [Results placeholder] Summarize the completed prototype and the
            performance demonstrated during testing.
          </p>
          <p className="wrist-copy">
            [Results placeholder] Describe the integrated system, the testing
            outcomes and any remaining limitations or future improvements.
          </p>
          <MediaGrid columns="minmax(0, 1fr) minmax(0, 2fr)" gap="0.75rem">
            <WristMedia name="pic2" alt="Robotic assembly on a workbench" aspectRatio="3 / 4" fit="cover" />
            <WristMedia name="pic3" alt="Team with the rover in an outdoor setting" aspectRatio="3 / 2" fit="cover" />
          </MediaGrid>
          <p className="wrist-copy">
            [Closing placeholder] Summarize the project's final outcomes and
            your individual engineering contributions.
          </p>
        </ProjectSection>

        {/* 6 — RESOURCES */}
        <ProjectSection title="Resources">
          <ResourceGrid
            resources={[
              {
                title: "Demonstration Video",
                href: media("demo.mp4"),
                preview: media("gif3.gif"),
                alt: "Robotic wrist workbench demonstration",
              },
              { id: "wrist-demo-2", title: "Demonstration Video", pending: true },
              { id: "wrist-demo-3", title: "Demonstration Video", pending: true },
            ]}
          />
        </ProjectSection>
      </div>
    </ProjectPageTemplate>
  );
}

export default RobotWristProject;
