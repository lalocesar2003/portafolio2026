import Image from 'next/image';
import Link from 'next/link';
import {
	ArrowUpRightIcon,
	CheckIcon,
	FileJsonIcon,
	FilmIcon,
	GitBranchIcon,
} from 'lucide-react';

import { ProjectVideo } from '@/components/project-video';

const stack = ['Python', 'Streamlit', 'Ollama', 'Pexels API', 'ffmpeg', 'JSON'];

const pipeline = [
	{ step: 'parse', output: 'data/scenes.json' },
	{ step: 'classify', output: 'data/visual_plan.json' },
	{ step: 'search', output: 'data/pexels_results.json' },
	{ step: 'score', output: 'data/scored_results.json' },
	{ step: 'panel', output: 'data/selected_assets.json' },
	{ step: 'export', output: 'exports/selected_broll.zip' },
	{ step: 'render', output: 'exports/preview_video.mp4' },
];

const visualTypes = [
	{
		type: 'self_recorded',
		description: 'Escenas que deben grabarse manualmente.',
		searchesPexels: 'No',
	},
	{
		type: 'screen_recording',
		description: 'Capturas de pantalla o demostraciones de producto.',
		searchesPexels: 'No',
	},
	{
		type: 'stock',
		description: 'Escenas ideales para usar clips de stock.',
		searchesPexels: 'Sí',
	},
	{
		type: 'mixed',
		description: 'Combinan recursos propios con apoyo de stock.',
		searchesPexels: 'Sí',
	},
];

const flowHighlights = [
	'El guion vive en script.md y se puede escribir manualmente o generar desde un brief.',
	'Cada fase lee y escribe JSON, así que el proceso se puede retomar desde cualquier punto.',
	'La clasificación visual usa IA local con Ollama para decidir qué tipo de recurso necesita cada escena.',
	'Pexels solo se consulta cuando el tipo visual realmente necesita stock.',
	'Streamlit permite revisar escenas, elegir clips, subir assets locales y generar un preview.',
];

export const VideoAutomatizerArticle = () => {
	return (
		<div className='space-y-16 text-base leading-8 text-white-200 sm:text-lg'>
			<section className='space-y-6'>
				<p className='text-xl leading-9 text-white sm:text-2xl'>
					videoautomatizer es un asistente para preparar B-roll en videos
					cortos. No genera video con IA: analiza el guion, detecta qué escenas
					necesitan apoyo visual, busca clips de stock cuando corresponde y
					ayuda a revisar la selección desde un panel local.
				</p>
				<p>
					La idea nació para reducir el trabajo repetitivo detrás de videos para
					TikTok, Reels o Shorts: pasar de un guion estructurado a una lista de
					recursos visuales revisables, exportables y listos para un preview.
				</p>
				<div className='flex flex-wrap gap-3'>
					<Link
						href='https://github.com/lalocesar2003/videoautomatizer'
						target='_blank'
						rel='noreferrer'
						className='inline-flex items-center gap-2 border border-purple bg-purple px-4 py-2 text-sm font-semibold text-black-100 transition-colors hover:bg-transparent hover:text-purple'>
						Ver repositorio
						<ArrowUpRightIcon
							size={16}
							aria-hidden='true'
						/>
					</Link>
				</div>
			</section>

			<section>
				<SectionTitle>Panel de Streamlit</SectionTitle>
				<div className='overflow-hidden border border-white/[0.1] bg-[#080b20]'>
					<div className='relative aspect-[16/9]'>
						<Image
							src='/projects/videoautomatizer/panel-streamlit.png'
							alt='Panel de Streamlit de videoautomatizer'
							fill
							className='object-cover object-top'
							sizes='(min-width: 768px) 768px, 100vw'
						/>
					</div>
				</div>
				<p className='mt-4 text-sm leading-6 text-white-200'>
					Esta captura muestra la zona para describir la idea del video,
					generar el guion y editarlo antes de aprobarlo como entrada del
					pipeline.
				</p>
			</section>

			<section>
				<SectionTitle>Pipeline completo</SectionTitle>
				<div className='space-y-3'>
					{pipeline.map((item, index) => (
						<div
							key={item.step}
							className='grid gap-3 border border-white/[0.1] bg-[#080b20] p-4 sm:grid-cols-[80px_1fr] sm:items-center'>
							<div className='flex items-center gap-3 text-purple'>
								<span className='flex size-8 items-center justify-center bg-purple text-xs font-bold text-black-100'>
									{String(index + 1).padStart(2, '0')}
								</span>
								<GitBranchIcon
									size={18}
									aria-hidden='true'
								/>
							</div>
							<div>
								<h3 className='font-mono text-sm font-semibold text-white'>
									python3 main.py {item.step}
								</h3>
								<p className='mt-1 font-mono text-xs text-white-200'>
									{item.output}
								</p>
							</div>
						</div>
					))}
				</div>
			</section>

			<section>
				<SectionTitle>Cómo funciona</SectionTitle>
				<ul className='space-y-4'>
					{flowHighlights.map(item => (
						<li
							key={item}
							className='flex gap-4 border-b border-white/[0.08] pb-4'>
							<CheckIcon
								className='mt-1 shrink-0 text-purple'
								size={19}
								aria-hidden='true'
							/>
							<span>{item}</span>
						</li>
					))}
				</ul>
			</section>

			<section>
				<SectionTitle>Tipos visuales detectados</SectionTitle>
				<div className='grid gap-4 sm:grid-cols-2'>
					{visualTypes.map(item => (
						<div
							key={item.type}
							className='border border-white/[0.1] bg-[#080b20] p-5'>
							<div className='mb-4 flex items-center justify-between gap-3'>
								<h3 className='font-mono text-sm font-semibold text-white'>
									{item.type}
								</h3>
								<span className='border border-white/[0.12] px-2 py-1 text-xs text-white-200'>
									Pexels: {item.searchesPexels}
								</span>
							</div>
							<p className='text-base leading-7'>{item.description}</p>
						</div>
					))}
				</div>
			</section>

			<section>
				<SectionTitle>Galería del proyecto</SectionTitle>
				<div className='grid gap-4 sm:grid-cols-3'>
					<GalleryImage />
					<GalleryPlaceholder
						icon={<FileJsonIcon aria-hidden='true' />}
						title='Pipeline'
						description='Captura del flujo completo pendiente.'
					/>
					<GalleryPlaceholder
						icon={<FilmIcon aria-hidden='true' />}
						title='Preview'
						description='Captura del video preliminar pendiente.'
					/>
				</div>
			</section>

			<section>
				<SectionTitle>Video demo</SectionTitle>
				<ProjectVideo />
				<p className='mt-4 text-sm leading-6 text-white-200'>
					El video de 30 a 60 segundos se añadirá más adelante, idealmente
					desde YouTube no listado o como MP4 optimizado si el archivo es
					liviano.
				</p>
			</section>

			<section className='border-l-2 border-[#ff4b4b] pl-6 sm:pl-8'>
				<h2 className='text-2xl font-bold text-white'>Resultado</h2>
				<p className='mt-4'>
					El proyecto deja un flujo guiado para pasar de una idea de video a una
					selección revisable de clips, con archivos intermedios claros y un
					preview preliminar que ayuda a validar el resultado antes de editar el
					video final.
				</p>
			</section>

			<section>
				<h2 className='text-2xl font-bold text-white'>Stack técnico</h2>
				<div className='mt-6 flex flex-wrap gap-2'>
					{stack.map(item => (
						<span
							key={item}
							className='border border-white/[0.12] bg-[#080b20] px-3 py-1 text-sm text-white-200'>
							#{item.replaceAll(' ', '')}
						</span>
					))}
				</div>
			</section>
		</div>
	);
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
	<h2 className='mb-7 text-2xl font-bold text-white sm:text-3xl'>{children}</h2>
);

const GalleryImage = () => (
	<div className='overflow-hidden border border-white/[0.1] bg-[#080b20]'>
		<div className='relative aspect-[4/3]'>
			<Image
				src='/projects/videoautomatizer/panel-streamlit.png'
				alt='Captura del panel de Streamlit'
				fill
				className='object-cover object-top'
				sizes='(min-width: 640px) 240px, 100vw'
			/>
		</div>
		<div className='p-4'>
			<h3 className='font-semibold text-white'>Panel Streamlit</h3>
			<p className='mt-1 text-sm leading-6 text-white-200'>
				Creación y edición del guion.
			</p>
		</div>
	</div>
);

const GalleryPlaceholder = ({
	icon,
	title,
	description,
}: {
	icon: React.ReactNode;
	title: string;
	description: string;
}) => (
	<div className='flex aspect-[4/3] flex-col justify-center border border-white/[0.1] bg-[#080b20] p-5'>
		<div className='mb-4 text-purple'>{icon}</div>
		<h3 className='font-semibold text-white'>{title}</h3>
		<p className='mt-2 text-sm leading-6 text-white-200'>{description}</p>
	</div>
);
