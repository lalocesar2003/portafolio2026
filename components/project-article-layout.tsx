import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeftIcon, ArrowRightIcon, FolderKanbanIcon } from 'lucide-react';

import type { Project } from '@/types/project';
import { ServerLabCover } from './server-lab-cover';
import { VideoAutomatizerCover } from './video-automatizer-cover';

export const ProjectArticleLayout = ({
	project,
	previousProject,
	nextProject,
	children,
}: {
	project: Project;
	previousProject?: Project;
	nextProject?: Project;
	children: React.ReactNode;
}) => {
	return (
		<main className='min-h-screen bg-black-100 text-white'>
			<header className='border-b border-white/[0.08]'>
				<div className='mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-10'>
					<Link
						href='/'
						className='font-semibold text-white transition-colors hover:text-purple'>
						Cesar Eduardo
					</Link>
					<Link
						href='/proyectos'
						className='flex items-center gap-2 text-sm text-white-200 transition-colors hover:text-white'>
						<FolderKanbanIcon
							size={17}
							aria-hidden='true'
						/>
						Proyectos
					</Link>
				</div>
			</header>

			<article>
				<section className='mx-auto w-full max-w-5xl px-5 pb-12 pt-16 sm:px-10 sm:pt-24'>
					<Link
						href='/proyectos'
						className='mb-10 inline-flex items-center gap-2 text-sm text-white-200 transition-colors hover:text-purple'>
						<ArrowLeftIcon
							size={17}
							aria-hidden='true'
						/>
						Volver a proyectos
					</Link>

					<p className='mb-5 text-sm font-semibold uppercase text-purple'>
						Caso de estudio
					</p>
					<h1 className='max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl'>
						{project.title}
					</h1>
					<p className='mt-6 max-w-3xl text-lg leading-8 text-white-200 sm:text-xl'>
						{project.des}
					</p>
				</section>

				<div className='mx-auto w-full max-w-6xl px-5 sm:px-10'>
					<div className='relative aspect-[16/8] overflow-hidden border border-white/[0.1] bg-[#13162d]'>
						{project.slug === 'servidor-casero-n8n' ? (
							<ServerLabCover />
						) : project.slug === 'videoautomatizer' ? (
							<VideoAutomatizerCover />
						) : (
							<Image
								src={project.img}
								alt={`Portada de ${project.title}`}
								fill
								priority
								className='object-cover'
							/>
						)}
					</div>
				</div>

				<div className='mx-auto w-full max-w-3xl px-5 py-16 sm:px-10 sm:py-24'>
					{children}
				</div>
			</article>

			<nav
				aria-label='Navegación entre proyectos'
				className='border-t border-white/[0.08]'>
				<div className='mx-auto grid w-full max-w-6xl gap-px bg-white/[0.08] sm:grid-cols-2'>
					<ProjectNavigationLink
						project={previousProject}
						direction='previous'
					/>
					<ProjectNavigationLink
						project={nextProject}
						direction='next'
					/>
				</div>
			</nav>
		</main>
	);
};

const ProjectNavigationLink = ({
	project,
	direction,
}: {
	project?: Project;
	direction: 'previous' | 'next';
}) => {
	if (!project) {
		return <div className='hidden min-h-36 bg-black-100 sm:block' />;
	}

	const isPrevious = direction === 'previous';

	return (
		<Link
			href={project.link}
			target={project.type === 'website' ? '_blank' : undefined}
			rel={project.type === 'website' ? 'noreferrer' : undefined}
			className={`flex min-h-36 items-center gap-4 bg-black-100 p-6 transition-colors hover:bg-[#080b20] sm:p-10 ${
				isPrevious ? '' : 'justify-end text-right'
			}`}>
			{isPrevious && (
				<ArrowLeftIcon
					size={22}
					aria-hidden='true'
				/>
			)}
			<div>
				<p className='text-xs uppercase text-white-200'>
					{isPrevious ? 'Proyecto anterior' : 'Proyecto siguiente'}
				</p>
				<p className='mt-2 font-semibold'>{project.title}</p>
			</div>
			{!isPrevious && (
				<ArrowRightIcon
					size={22}
					aria-hidden='true'
				/>
			)}
		</Link>
	);
};
