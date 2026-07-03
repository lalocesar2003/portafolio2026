import Link from 'next/link';
import { ArrowLeftIcon } from 'lucide-react';

export default function ProjectNotFound() {
	return (
		<main className='flex min-h-screen items-center justify-center bg-black-100 px-5 text-white'>
			<div className='max-w-lg text-center'>
				<p className='text-sm font-semibold uppercase text-purple'>Error 404</p>
				<h1 className='mt-4 text-4xl font-bold'>Proyecto no encontrado</h1>
				<p className='mt-5 leading-7 text-white-200'>
					El proyecto que buscas no existe o todavía no está publicado.
				</p>
				<Link
					href='/proyectos'
					className='mt-8 inline-flex items-center gap-2 border border-white/[0.15] bg-[#080b20] px-5 py-3 text-sm transition-colors hover:border-purple'>
					<ArrowLeftIcon
						size={17}
						aria-hidden='true'
					/>
					Volver a proyectos
				</Link>
			</div>
		</main>
	);
}
