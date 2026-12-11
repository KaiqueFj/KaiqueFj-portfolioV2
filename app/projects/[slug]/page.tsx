import SelectedProject from "@/app/_components/Project/SelectedProject";
import { projects } from "@/app/data/projectsData";
import { pageMetadata } from "@/app/data/site";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const { title, description, slug } = await getProject(params);
  return pageMetadata(title, description, `/projects/${slug}`);
}

export default async function ProjectPage({ params }: Props) {
  return <SelectedProject project={await getProject(params)} />;
}
