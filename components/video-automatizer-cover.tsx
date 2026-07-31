import { BotIcon, ClapperboardIcon, FileJsonIcon, FilmIcon, WorkflowIcon } from 'lucide-react';

const pipeline = ['script.md', 'parse', 'classify', 'search', 'score', 'panel', 'render'];

export const VideoAutomatizerCover = () => {
	return (
		<div className='relative flex size-full overflow-hidden bg-[#070914] text-white'>
			<div className='absolute inset-x-0 top-0 h-1 bg-[#ff4b4b]' />
			<div className='grid size-full grid-cols-1 lg:grid-cols-[0.95fr_1.05fr]'>
				<div className='flex flex-col justify-between p-6 sm:p-8 lg:p-10'>
					<div>
						<div className='mb-5 flex size-12 items-center justify-center border border-white/[0.14] bg-white/[0.06] text-[#ff4b4b]'>
							<ClapperboardIcon
								size={25}
								aria-hidden='true'
							/>
						</div>
						<p className='mb-3 text-xs font-semibold uppercase tracking-widest text-[#ffb0b0]'>
							Automatización de B-roll
						</p>
						<h3 className='text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl'>
							videoautomatizer
						</h3>
						<p className='mt-4 max-w-md text-sm leading-6 text-white-200 sm:text-base'>
							Guion, clasificación visual, búsqueda de stock y preview desde un
							panel local con Streamlit.
						</p>
					</div>

					<div className='mt-8 grid grid-cols-3 gap-3 text-xs text-white-200'>
						<Stat
							icon={<BotIcon aria-hidden='true' />}
							label='Ollama'
						/>
						<Stat
							icon={<WorkflowIcon aria-hidden='true' />}
							label='Pipeline'
						/>
						<Stat
							icon={<FilmIcon aria-hidden='true' />}
							label='Preview'
						/>
					</div>
				</div>

				<div className='hidden border-l border-white/[0.08] p-6 lg:block'>
					<div className='h-full border border-white/[0.12] bg-black/30 p-5'>
						<div className='mb-5 flex items-center gap-2 text-sm text-white-200'>
							<FileJsonIcon
								size={17}
								aria-hidden='true'
							/>
							data/timeline.json
						</div>
						<div className='space-y-3'>
							{pipeline.map((step, index) => (
								<div
									key={step}
									className='flex items-center gap-3'>
									<span className='flex size-8 shrink-0 items-center justify-center bg-[#ff4b4b] text-xs font-bold text-white'>
										{String(index + 1).padStart(2, '0')}
									</span>
									<div className='h-10 flex-1 border border-white/[0.1] bg-white/[0.04] px-3 py-2 font-mono text-xs text-white-200'>
										{step}
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

const Stat = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
	<div className='flex min-h-20 flex-col justify-center gap-2 border border-white/[0.1] bg-white/[0.04] p-3'>
		<div className='text-[#ffb0b0]'>{icon}</div>
		<span>{label}</span>
	</div>
);
