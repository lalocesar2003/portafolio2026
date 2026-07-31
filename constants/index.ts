import type { Project } from '@/types/project';

export const navItems = [
	{ name: 'Sobre mí', link: '#about' },
	{ name: 'Proyectos', link: '#projects' },
	{ name: 'Experiencia', link: '#experience' },
	{ name: 'Contacto', link: '#contact' },
];

export const projects: Project[] = [
	{
		id: 1,
		type: 'website',
		title: 'DAS Market',
		des: 'Marketplace local que conecta compradores y vendedores para realizar ventas rápidas.',
		img: '/p1.svg',
		iconLists: ['/re.svg', '/next.svg', '/tail.svg', '/ts.svg', '/psql.svg', '/dock.svg'],
		link: 'https://vender.das.market/',
		featured: true,
	},
	{
		id: 2,
		type: 'website',
		title: 'Sinecta IA',
		des: 'Software de gestión de riesgos agrofinancieros impulsado por IA para optimizar procesos de seguros agrícolas.',
		img: '/sinecta.png',
		iconLists: ['/re.svg', '/next.svg', '/tail.svg', '/ts.svg'],
		link: 'https://sinecta.com/',
		featured: true,
	},
	{
		id: 3,
		type: 'website',
		title: 'Renovacasas',
		des: 'Sitio inmobiliario donde los usuarios pueden consultar y publicar propiedades en venta.',
		img: '/renovacasas.png',
		iconLists: ['/psql.svg', '/dock.svg', '/tail.svg', '/ts.svg', '/re.svg', '/next.svg'],
		link: 'https://renovacasas.com.mx/',
		featured: true,
	},
	{
		id: 4,
		type: 'article',
		slug: 'servidor-casero-n8n',
		title: 'De laptop antigua a servidor casero',
		des: 'Ubuntu Server 24, Docker y n8n para construir un laboratorio de automatizaciones propio.',
		img: '/bg.png',
		iconLists: ['/dock.svg', '/c.svg', '/git.svg'],
		link: '/proyectos/servidor-casero-n8n',
		featured: true,
	},
	{
		id: 5,
		type: 'website',
		title: 'Hospedaje Virgen del Carmen',
		des: 'Sitio web desarrollado para un cliente con PHP, phpMyAdmin y SQL, desplegado en un VPS propio.',
		img: '/p4.svg',
		iconLists: ['/c.svg', '/psql.svg', '/dock.svg'],
		link: 'https://hospedajevirgendelcarmen.com/',
		featured: true,
	},
	{
		id: 6,
		type: 'article',
		slug: 'videoautomatizer',
		title: 'videoautomatizer',
		des: 'Asistente de B-roll automático para videos cortos usando Python, Streamlit, Ollama, Pexels API y ffmpeg.',
		img: '/projects/videoautomatizer/panel-streamlit.png',
		iconLists: ['/py.svg', '/streamlit.svg', '/ffmpeg.svg'],
		link: '/proyectos/videoautomatizer',
		featured: true,
	},
];

export const companies = [
	{
		id: 1,
		name: 'cloudinary',
		img: '/cloud.svg',
		nameImg: '/cloudName.svg',
	},
	{
		id: 2,
		name: 'appwrite',
		img: '/app.svg',
		nameImg: '/appName.svg',
	},
	{
		id: 3,
		name: 'HOSTINGER',
		img: '/host.svg',
		nameImg: '/hostName.svg',
	},
	{
		id: 4,
		name: 'stream',
		img: '/s.svg',
		nameImg: '/streamName.svg',
	},
	{
		id: 5,
		name: 'docker.',
		img: '/dock.svg',
		nameImg: '/dockerName.svg',
	},
];

export const workExperience = [
	{
		id: 1,
		title: 'Desarrollador web freelance',
		desc: 'Desarrollo y mantenimiento de experiencias web utilizando tecnologías modernas.',
		className: 'md:col-span-2',
		thumbnail: '/exp1.svg',
	},
	{
		id: 2,
		title: 'Desarrollador fullstack',
		desc: 'Desarrollo y actualización de un sistema interno para pedidos e inventario.',
		className: 'md:col-span-2',
		thumbnail: '/exp2.svg',
	},
	{
		id: 3,
		title: 'Desarrollador y socio fundador de una startup',
		desc: 'Diseño y desarrollo de un SaaS para marketplace, inventario, pedidos y entregas.',
		className: 'md:col-span-2',
		thumbnail: '/exp3.svg',
	},
	{
		id: 4,
		title: 'Desarrollador en una fábrica de software',
		desc: 'Diseño, desarrollo y mantenimiento de proyectos para distintos clientes aplicando buenas prácticas.',
		className: 'md:col-span-2',
		thumbnail: '/exp4.svg',
	},
];

export const socialMedia = [
	{
		id: 1,
		img: '/git.svg',
		link:'#'
	},
	{
		id: 2,
		img: '/twit.svg',
		link:'#'
	},
	{
		id: 3,
		img: '/link.svg',
		link:'#'
	},
];
