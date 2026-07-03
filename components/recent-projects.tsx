import { projects } from '@/constants';
import { ProjectGrid } from './project-cards';
import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';

export const RecentProjects = () => {
	return (
		<div
			className='py-20'
			id='projects'>
			<h1 className='heading'>
				Una selección de mis{' '}
				<span className='text-purple'>proyectos recientes</span>
			</h1>
			<ProjectGrid projects={projects.filter(project => project.featured)} />
			<div className='mt-4 flex justify-center'>
				<Link
					href='/proyectos'
					className='inline-flex items-center gap-2 border border-white/[0.15] bg-[#080b20] px-5 py-3 text-sm text-white transition-colors hover:border-purple'>
					Ver todos los proyectos
					<ArrowRightIcon
						size={17}
						aria-hidden='true'
					/>
				</Link>
			</div>
		</div>
	);
};
