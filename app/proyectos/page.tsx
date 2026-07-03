import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeftIcon } from 'lucide-react';

import { ProjectGrid } from '@/components/project-cards';
import { projects } from '@/constants';

export const metadata: Metadata = {
	title: 'Proyectos | Cesar Eduardo Chuquillanqui Cruz',
	description:
		'Proyectos web, automatizaciones, infraestructura y casos de estudio de Cesar Eduardo Chuquillanqui Cruz.',
};

export default function ProjectsPage() {
	return (
		<main className='min-h-screen bg-black-100 px-5 pb-24 text-white sm:px-10'>
			<div className='mx-auto w-full max-w-7xl pt-10'>
				<Link
					href='/'
					className='inline-flex items-center gap-2 text-sm text-white-200 transition-colors hover:text-purple'>
					<ArrowLeftIcon
						size={17}
						aria-hidden='true'
					/>
					Volver al inicio
				</Link>

				<header className='mx-auto max-w-3xl pb-8 pt-20 text-center'>
					<p className='text-sm font-semibold uppercase text-purple'>Portafolio</p>
					<h1 className='mt-4 text-4xl font-bold sm:text-5xl'>Todos mis proyectos</h1>
					<p className='mt-5 text-lg leading-8 text-white-200'>
						Sitios web, automatizaciones y casos de estudio donde documento el
						proceso detrás de cada solución.
					</p>
				</header>

				<ProjectGrid projects={projects} />
			</div>
		</main>
	);
}
