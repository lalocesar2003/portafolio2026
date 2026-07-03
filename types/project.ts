export type Project = {
	id: number;
	type: 'website' | 'article';
	title: string;
	des: string;
	img: string;
	iconLists: string[];
	link: string;
	featured: boolean;
	slug?: string;
};
