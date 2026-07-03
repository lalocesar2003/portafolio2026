import { NetworkIcon, ServerIcon, WorkflowIcon } from 'lucide-react';

export const ServerLabCover = () => {
	return (
		<div className='relative flex size-full items-center justify-center overflow-hidden bg-[#050714] px-6 py-8 sm:px-12'>
			<div className='absolute inset-0 bg-grid-white/[0.04]' />

			<div className='relative grid w-full max-w-4xl gap-4 sm:grid-cols-[1.35fr_0.65fr]'>
				<div className='border border-white/[0.14] bg-black/70 shadow-2xl'>
					<div className='flex items-center gap-2 border-b border-white/[0.1] px-4 py-3'>
						<span className='size-2 rounded-full bg-red-400' />
						<span className='size-2 rounded-full bg-amber-300' />
						<span className='size-2 rounded-full bg-emerald-400' />
						<span className='ml-2 text-[10px] uppercase text-white/45'>
							server@homelab
						</span>
					</div>
					<div className='space-y-2 p-4 font-mono text-[10px] leading-5 text-emerald-300 sm:p-6 sm:text-xs'>
						<p>$ systemctl status automation</p>
						<p className='text-white/55'>● active (running)</p>
						<p>$ docker compose ps</p>
						<p className='text-cyan-300'>workflow_service · healthy</p>
					</div>
				</div>

				<div className='grid grid-cols-3 gap-2 sm:grid-cols-1'>
					<CoverMetric
						icon={<ServerIcon aria-hidden='true' />}
						label='Ubuntu Server 24'
					/>
					<CoverMetric
						icon={<WorkflowIcon aria-hidden='true' />}
						label='Automatización'
					/>
					<CoverMetric
						icon={<NetworkIcon aria-hidden='true' />}
						label='Homelab'
					/>
				</div>
			</div>
		</div>
	);
};

const CoverMetric = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
	<div className='flex min-h-16 flex-col items-center justify-center gap-2 border border-white/[0.12] bg-[#0b1024]/90 p-2 text-center text-white-200 sm:min-h-0 sm:flex-row sm:justify-start sm:p-4 sm:text-left'>
		<span className='text-cyan-300'>{icon}</span>
		<span className='text-[9px] font-medium sm:text-xs'>{label}</span>
	</div>
);
