import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ProjectArticleLayout } from '@/components/project-article-layout';
import { projectArticles } from '@/components/project-articles';
import { projects } from '@/constants';

type ProjectPageProps = {
	params: {
		slug: string;
	};
};

const articleProjects = projects.filter(
	project => project.type === 'article' && project.slug
);

export const generateStaticParams = () =>
	articleProjects.map(project => ({ slug: project.slug }));

export const generateMetadata = ({ params }: ProjectPageProps): Metadata => {
	const project = articleProjects.find(item => item.slug === params.slug);

	if (!project) {
		return { title: 'Proyecto no encontrado' };
	}

	return {
		title: `${project.title} | Cesar Eduardo`,
		description: project.des,
		openGraph: {
			title: project.title,
			description: project.des,
			images: [project.img],
			type: 'article',
		},
	};
};

export default function ProjectPage({ params }: ProjectPageProps) {
	const projectIndex = articleProjects.findIndex(item => item.slug === params.slug);
	const project = articleProjects[projectIndex];
	const Article = projectArticles[params.slug];

	if (!project || !Article) {
		notFound();
	}

	return (
		<ProjectArticleLayout
			project={project}
			previousProject={articleProjects[projectIndex - 1]}
			nextProject={articleProjects[projectIndex + 1]}>
			<Article />
		</ProjectArticleLayout>
	);
}
