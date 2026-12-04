import ProjectGallery from "@/components/project-gallery.client";
import {
  LabHeading,
  LabNotebooks,
  RagPipeline,
} from "@/components/python-lab.client";
import { portfolioMetadata } from "@/lib/seo";

export function generateMetadata() {
  return portfolioMetadata("/projects/python", "projectsPython");
}

export default function Page() {
  return (
    <ProjectGallery
      category="python"
      heading={<LabHeading />}
      aside={<RagPipeline />}
      footer={<LabNotebooks className="mt-5" />}
    />
  );
}
