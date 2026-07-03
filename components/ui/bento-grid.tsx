'use client';

import { useState } from 'react';

import Lottie from 'lottie-react';

import { CopyIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

import animationData from '@/config/confetti.json';

import GridGlobe from './grid-globe';
import MagicButton from '../magic-button';
import { GradientBg } from './gradient-bg';

export const BentoGrid = ({
	className,
	children,
}: {
	className?: string;
	children?: React.ReactNode;
}) => {
	return (
		<div
			className={cn(
				'grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto',
				className,
			)}>
			{children}
		</div>
	);
};
const leftLists = [
	'ReactJS',
	'NextJS',
	'Typescript',
	'NodeJS',
	'MongoDB',
	'PostgreSQL',
	'GraphQL',
	'MySQL',
	'Git',
	'Angular',
];
const rightLists = [
	'PHP',
	'Laravel',
	'VueJS',
	'Docker',
	'NestJS',
	'Firebase',
	'TailwindCSS',
	'GSAP',
	'Framer Motion',
	'ThreeJS',
	'Cypress',
	'Jest',
];

export const BentoGridItem = ({
	className,
	id,
	title,
	description,
	img,
	imgClassName,
	titleClassName,
	spareImg,
}: {
	className?: string;
	id: number;
	title?: string | React.ReactNode;
	description?: string | React.ReactNode;
	img?: string;
	imgClassName?: string;
	titleClassName?: string;
	spareImg?: string;
}) => {
	const [copied, setCopied] = useState(false);

	const handleCopy = () => {
		const text = 'ceed1000@gmail.com';
		if (navigator?.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard
				.writeText(text)
				.then(() => {
					setCopied(true);
				})
				.catch(() => {
					// fallback if clipboard API fails
					const textarea = document.createElement('textarea');
					textarea.value = text;
					document.body.appendChild(textarea);
					textarea.select();
					try {
						document.execCommand('copy');
						setCopied(true);
					} catch (err) {
						// handle error if needed
					}
					document.body.removeChild(textarea);
				});
		} else {
			// fallback for older browsers
			const textarea = document.createElement('textarea');
			textarea.value = text;
			document.body.appendChild(textarea);
			textarea.select();
			try {
				document.execCommand('copy');
				setCopied(true);
			} catch (err) {
				// handle error if needed
			}
			document.body.removeChild(textarea);
		}
	};

	return (
		<div
			className={cn(
				'row-span-1 relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none justify-between flex flex-col space-y-4',
				{
					'lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]': id === 1,
					'lg:col-span-2 md:col-span-3 md:row-span-2': id === 2 || id === 3,
					'lg:col-span-2 md:col-span-3 md:row-span-1': id === 4 || id === 6,
					'md:col-span-3 md:row-span-2': id === 5,
				},
			)}
			style={{
				background: 'rgb(4,7,29)',
				backgroundColor:
					'linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)',
			}}>
			<div className={`${id === 6 ? 'flex justify-center' : ''} h-full`}>
				<div className='w-full h-full absolute'>
					{img && (
						<img
							src={img}
							alt={img}
							className={cn('object-cover object-center ', {
								'w-full h-full': id === 1,
								'absolute right-0 bottom-0 md:w-96 w-60': id === 5,
							})}
						/>
					)}
				</div>
				<div
					className={`absolute right-0 -bottom-5 ${
						id === 5 ? 'w-full opacity-80' : ''
					}`}>
					{spareImg && (
						<img
							src={spareImg}
							alt={spareImg}
							//   width={220}
							className='object-cover object-center w-full h-full'
						/>
					)}
				</div>
				{id === 6 && (
					<GradientBg>
						<div className='absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl'></div>
					</GradientBg>
				)}

				<div
					className={cn(
						'group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10',
						{
							'justify-end': id === 1,
							'justify-start': id === 2 || id === 4,
							'justify-center': id === 3,
							'justify-center md:justify-start lg:justify-center': id === 5,
							'justify-center md:max-w-full max-w-60 text-center': id === 6,
						},
					)}>
					<div className='font-sans font-extralight md:max-w-32 md:text-xs lg:text-base text-sm text-[#C1C2D3] z-10'>
						{description}
					</div>
					<div
						className={`font-sans text-lg lg:text-3xl max-w-96 font-bold z-10`}>
						{title}
					</div>

					{id === 2 && <GridGlobe />}

					{id === 3 && (
						<div className='flex gap-1 lg:gap-5 w-fit absolute -right-3 lg:right-1'>
							<div className='flex flex-col gap-3 md:gap-3 lg:gap-8 animate-scrollVertical'>
								{[...leftLists, ...leftLists, ...leftLists].map((item, i) => (
									<span
										key={i}
										className='lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 
                    lg:opacity-100 rounded-lg text-center bg-[#10132E]'>
										{item}
									</span>
								))}
							</div>
							<div className='flex flex-col gap-3 md:gap-3 lg:gap-8 animate-scrollVerticalReverse'>
								{[...rightLists, ...rightLists, ...rightLists].map(
									(item, i) => (
										<span
											key={i}
											className='lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50 
                    lg:opacity-100 rounded-lg text-center bg-[#10132E]'>
											{item}
										</span>
									),
								)}
							</div>
						</div>
					)}
					{id === 6 && (
						<div className='mt-5 relative'>
							<div
								className={`absolute -bottom-5 right-0 ${
									copied ? 'block' : 'block'
								}`}>
								<Lottie
									animationData={animationData}
									loop={copied}
									autoplay={copied}
									style={{ height: 200, width: 400 }}
								/>
							</div>

							<MagicButton
								title={copied ? 'Correo copiado' : 'Copiar mi correo'}
								icon={<CopyIcon />}
								position='left'
								handleClick={handleCopy}
								otherClasses='!bg-[#161A31]'
							/>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};
