import { PlayIcon } from 'lucide-react';

type VideoSource =
	| {
			type: 'youtube';
			src: string;
			title: string;
	  }
	| {
			type: 'mp4';
			src: string;
			poster?: string;
			title: string;
	  };

export const ProjectVideo = ({ source }: { source?: VideoSource }) => {
	if (!source) {
		return (
			<div className='flex aspect-video items-center justify-center border border-white/[0.12] bg-[#080b20]'>
				<div className='flex flex-col items-center gap-4 px-6 text-center text-white-200'>
					<PlayIcon
						size={34}
						aria-hidden='true'
					/>
					<p>Video del proceso disponible próximamente.</p>
				</div>
			</div>
		);
	}

	if (source.type === 'youtube') {
		return (
			<div className='aspect-video overflow-hidden border border-white/[0.12] bg-black'>
				<iframe
					src={source.src}
					title={source.title}
					className='size-full'
					allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
					allowFullScreen
				/>
			</div>
		);
	}

	return (
		<div className='aspect-video overflow-hidden border border-white/[0.12] bg-black'>
			<video
				className='size-full object-contain'
				controls
				preload='metadata'
				poster={source.poster}>
				<source
					src={source.src}
					type='video/mp4'
				/>
				Tu navegador no puede reproducir este video.
			</video>
		</div>
	);
};
