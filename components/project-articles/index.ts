import type { ComponentType } from 'react';

import { ServidorCaseroN8nArticle } from './servidor-casero-n8n';

export const projectArticles: Record<string, ComponentType> = {
	'servidor-casero-n8n': ServidorCaseroN8nArticle,
};
