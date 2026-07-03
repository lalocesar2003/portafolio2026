import { CameraIcon, CheckIcon, LaptopIcon, NetworkIcon, ServerIcon } from 'lucide-react';

import { ProjectVideo } from '@/components/project-video';

const reasons = [
	{
		title: 'Independencia y control',
		text: 'Mantener mis flujos y servicios funcionando dentro de un entorno propio.',
	},
	{
		title: 'Aprendizaje real',
		text: 'Practicar networking, seguridad, Docker, despliegue y mantenimiento en un escenario cercano a producción.',
	},
	{
		title: 'Optimización de costos',
		text: 'Reutilizar hardware disponible y darle una segunda vida útil.',
	},
	{
		title: 'Base para escalar',
		text: 'Dejar el entorno preparado para monitoreo, copias de seguridad, túneles seguros y nuevas herramientas.',
	},
];

const currentUses = [
	'Automatizaciones internas con n8n.',
	'Integraciones y pruebas de flujos para proyectos reales.',
	'Un entorno estable para construir y validar procesos antes de pasarlos a producción.',
];

const tags = [
	'Ubuntu Server',
	'n8n',
	'Automatización',
	'Homelab',
	'DevOps',
	'Docker',
	'SysAdmin',
	'Productividad',
];

export const ServidorCaseroN8nArticle = () => {
	return (
		<div className='space-y-16 text-base leading-8 text-white-200 sm:text-lg'>
			<section className='space-y-6'>
				<p className='text-xl leading-9 text-white sm:text-2xl'>
					Convertí una laptop antigua en un servidor casero con Ubuntu Server
					24, enfocado en algo muy específico: automatizaciones con n8n.
				</p>
				<p>
					Era un proyecto que quería construir desde hace tiempo. La meta no era
					solo instalar herramientas, sino preparar un entorno propio para
					desplegar, probar y mantener servicios de forma estable.
				</p>
			</section>

			<section>
				<SectionTitle>El servidor y el setup</SectionTitle>
				<div className='grid gap-4 sm:grid-cols-3'>
					<GalleryPlaceholder
						icon={<LaptopIcon aria-hidden='true' />}
						label='Laptop reutilizada'
					/>
					<GalleryPlaceholder
						icon={<ServerIcon aria-hidden='true' />}
						label='Ubuntu Server 24'
					/>
					<GalleryPlaceholder
						icon={<NetworkIcon aria-hidden='true' />}
						label='Entorno de red'
					/>
				</div>
				<p className='mt-4 flex items-center gap-2 text-sm text-white-200'>
					<CameraIcon
						size={16}
						aria-hidden='true'
					/>
					Las fotografías reales del setup se añadirán próximamente.
				</p>
			</section>

			<section>
				<SectionTitle>¿Por qué lo hice?</SectionTitle>
				<div className='grid gap-4 sm:grid-cols-2'>
					{reasons.map(reason => (
						<div
							key={reason.title}
							className='border border-white/[0.1] bg-[#080b20] p-6'>
							<div className='mb-4 flex size-9 items-center justify-center bg-purple text-black-100'>
								<CheckIcon
									size={18}
									aria-hidden='true'
								/>
							</div>
							<h3 className='font-semibold text-white'>{reason.title}</h3>
							<p className='mt-2 text-base leading-7'>{reason.text}</p>
						</div>
					))}
				</div>
			</section>

			<section>
				<SectionTitle>¿Para qué lo estoy usando hoy?</SectionTitle>
				<ul className='space-y-4'>
					{currentUses.map(use => (
						<li
							key={use}
							className='flex gap-4 border-b border-white/[0.08] pb-4'>
							<CheckIcon
								className='mt-1 shrink-0 text-purple'
								size={19}
								aria-hidden='true'
							/>
							<span>{use}</span>
						</li>
					))}
				</ul>
			</section>

			<section>
				<SectionTitle>Video del proceso</SectionTitle>
				<ProjectVideo />
			</section>

			<section className='border-l-2 border-purple pl-6 sm:pl-8'>
				<p className='text-xl leading-9 text-white sm:text-2xl'>
					Me encanta porque es uno de esos proyectos pequeños que terminan
					convirtiéndose en una pieza clave para la productividad y la
					operación.
				</p>
				<p className='mt-5'>
					Si estás construyendo automatizaciones o quieres un laboratorio real
					para aprender, montar tu propio servidor con hardware reciclado es un
					excelente inicio.
				</p>
			</section>

			<section>
				<h2 className='text-2xl font-bold text-white'>¿Ya tienes un homelab?</h2>
				<p className='mt-4'>
					Siempre hay nuevas ideas para mejorar un entorno como este: monitoreo,
					backups, seguridad y servicios que merecen una segunda etapa.
				</p>
				<div className='mt-8 flex flex-wrap gap-2'>
					{tags.map(tag => (
						<span
							key={tag}
							className='border border-white/[0.12] bg-[#080b20] px-3 py-1 text-sm text-white-200'>
							#{tag.replace(' ', '')}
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

const GalleryPlaceholder = ({
	icon,
	label,
}: {
	icon: React.ReactNode;
	label: string;
}) => (
	<div className='flex aspect-[4/3] flex-col items-center justify-center gap-3 border border-white/[0.1] bg-[#080b20] p-5 text-center text-white-200'>
		<div className='text-purple'>{icon}</div>
		<span className='text-sm'>{label}</span>
	</div>
);
