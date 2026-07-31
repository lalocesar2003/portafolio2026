import Image from 'next/image';
import Link from 'next/link';
import { NavigationIcon } from 'lucide-react';

import bgImage from '@/public/bg.png';
import type { Project } from '@/types/project';

import { PinContainer } from './ui/pin-container';
import { ServerLabCover } from './server-lab-cover';
import { VideoAutomatizerCover } from './video-automatizer-cover';

export const ProjectGrid = ({ projects }: { projects: Project[] }) => {
	return (
		<div className='flex flex-wrap items-center justify-center p-4 gap-x-24 gap-y-8 mt-10'>
			{projects.map(item => (
				<ProjectCard
					key={item.id}
					project={item}
				/>
			))}
		</div>
	);
};

const ProjectCard = ({ project: item }: { project: Project }) => {
	const isWebsite = item.type === 'website';

	return (
		<div className='sm:h-[41rem] w-[80vw] sm:w-[570px] h-[32rem] lg:min-h-[32.5rem] flex items-center justify-center'>
			<PinContainer
				title={item.link}
				href={item.link}
				external={isWebsite}>
				<Link
					href={item.link}
					target={isWebsite ? '_blank' : undefined}
					rel={isWebsite ? 'noreferrer' : undefined}
					aria-label={`${isWebsite ? 'Visitar' : 'Leer'} ${item.title}`}
					className='block'>
				<div className='relative flex items-center justify-center sm:w-[570px] w-[80vw] overflow-hidden h-[30vh] sm:h-[40vh] mb-10'>
					<div
						className='relative w-full h-full overflow-hidden lg:rounded-3xl bg-[#13162d]'
						style={{ backgroundColor: '#13162D' }}>
						<Image
							src={bgImage}
							alt=''
						/>
					</div>
					{item.slug === 'servidor-casero-n8n' ? (
						<div className='absolute inset-0 z-10'>
							<ServerLabCover />
						</div>
					) : item.slug === 'videoautomatizer' ? (
						<div className='absolute inset-0 z-10'>
							<VideoAutomatizerCover />
						</div>
					) : (
						<Image
							src={item.img}
							alt={`Vista previa de ${item.title}`}
							fill
							className='z-10 absolute bottom-0'
						/>
					)}
				</div>

				<h2 className='font-bold lg:text-2xl md:text-xl text-base line-clamp-1'>
					{item.title}
				</h2>

				<p
					className='lg:text-xl lg:font-normal font-light text-sm line-clamp-2'
					style={{
						color: '#BEC1DD',
						margin: '1vh 0',
					}}>
					{item.des}
				</p>

				<div className='flex items-center justify-between mt-7 mb-3'>
					<div className='flex items-center'>
						{item.iconLists.map((icon, index) => (
							<div
								key={icon}
								className='border border-white/[.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center'
								style={{
									transform: `translateX(-${5 * index + 2}px)`,
								}}>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								<img
									src={icon}
									alt=''
									className='p-2'
								/>
							</div>
						))}
					</div>

					<div className='flex justify-center items-center'>
						<p className='flex lg:text-xl md:text-xs text-sm text-purple'>
							{isWebsite ? 'Ver sitio' : 'Leer proyecto'}
						</p>
						<NavigationIcon
							className='ms-3'
							color='#CBACF9'
							size={16}
						/>
					</div>
				</div>
				</Link>
			</PinContainer>
		</div>
	);
};
