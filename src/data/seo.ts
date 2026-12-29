import { articles, getReadingTime } from "./blog";
import { projects } from "./projects";
import { getServicePages, servicePages } from "./services";
import type { Locale } from "../i18n/locale";
import { localizePath } from "../i18n/locale";
import { englishArticleCopy } from "../i18n/blogCopy";
import { sitesCampinasFaq } from "./sites-campinas";

export const SITE_URL = "https://lucascoelhoux.site";

export interface BreadcrumbItem {
	name: string;
	href?: string;
}

export interface SeoPage {
	path: string;
	title: string;
	description: string;
	image: string;
	imageAlt: string;
	imageWidth: number;
	imageHeight: number;
	ogType: "website" | "article";
	schema: Record<string, unknown>;
}

const person = {
	"@type": "Person",
	"@id": `${SITE_URL}/#person`,
	name: "Lucas Coelho",
	url: `${SITE_URL}/`,
	jobTitle: "Designer Digital",
	address: {
		"@type": "PostalAddress",
		addressLocality: "Campinas",
		addressRegion: "SP",
		addressCountry: "BR",
	},
	sameAs: [
		"https://www.linkedin.com/in/lucascoelhodesigner/",
		"https://www.behance.net/lucascoelho30",
		"https://github.com/lucasignislab",
	],
	knowsAbout: [
		"Design digital",
		"Web design",
		"UX/UI design",
		"Product design",
		"Design systems",
		"Identidade visual",
	],
};

const caseSchema = (
	name: string,
	description: string,
	path: string,
	image: string,
	year: string,
	keywords: string[]
) => ({
	"@context": "https://schema.org",
	"@type": "CreativeWork",
	name,
	description,
	url: `${SITE_URL}${path}`,
	image: `${SITE_URL}${image}`,
	dateCreated: year,
	inLanguage: "pt-BR",
	keywords,
	creator: person,
	isPartOf: {
		"@type": "WebSite",
		name: "Portfólio de Lucas Coelho",
		url: `${SITE_URL}/`,
	},
});

const blogSchema = {
	"@context": "https://schema.org",
	"@type": "Blog",
	"@id": `${SITE_URL}/blog/#blog`,
	name: "Blog — Lucas Coelho",
	description:
		"Escritos sobre design, produto e código por Lucas Coelho, designer digital em Campinas.",
	url: `${SITE_URL}/blog`,
	inLanguage: "pt-BR",
	author: person,
	isPartOf: {
		"@type": "WebSite",
		name: "Portfólio de Lucas Coelho",
		url: `${SITE_URL}/`,
	},
};

const articleSeoPage = (article: (typeof articles)[number]): SeoPage => ({
	path: `/blog/${article.slug}`,
	title: article.seoTitle ?? `${article.title} | Blog Lucas Coelho`,
	description: article.ogDescription,
	image: article.coverImage,
	imageAlt: article.coverImageAlt,
	imageWidth: 1024,
	imageHeight: 576,
	ogType: "article",
	schema: {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: article.title,
		description: article.ogDescription,
		url: `${SITE_URL}/blog/${article.slug}/`,
		mainEntityOfPage: `${SITE_URL}/blog/${article.slug}/`,
		image: `${SITE_URL}${article.coverImage}`,
		datePublished: article.date,
		dateModified: article.date,
		inLanguage: "pt-BR",
		keywords: article.tags,
		wordCount: getReadingTime(article) * 200,
		author: person,
		isPartOf: { "@id": `${SITE_URL}/blog/#blog` },
	},
});

const articleSeoPages: Record<string, SeoPage> = Object.fromEntries(
	articles.map(article => [`/blog/${article.slug}`, articleSeoPage(article)])
);

const serviceSeoPages: Record<string, SeoPage> = Object.fromEntries(
	servicePages.map(service => [
		service.path,
		{
			path: service.path,
			title: service.title,
			description: service.description,
			image: "/og-card.png",
			imageAlt: `${service.label} — Lucas Coelho`,
			imageWidth: 1200,
			imageHeight: 630,
			ogType: "website",
			schema: {
				"@context": "https://schema.org",
				"@type": "Service",
				name: service.label,
				description: service.description,
				url: `${SITE_URL}${service.path}/`,
				serviceType: service.label,
				provider: person,
				areaServed: [
					{ "@type": "City", name: "Campinas" },
					{ "@type": "Country", name: "Brasil" },
				],
				inLanguage: "pt-BR",
			},
		},
	])
);

export const seoPages: Record<string, SeoPage> = {
	"/blog": {
		path: "/blog",
		title: "Blog de design, produto e código | Lucas Coelho",
		description:
			"Artigos de Lucas Coelho sobre design systems, product design, UX/UI e front-end: processo real, decisões e aprendizados de projetos digitais.",
		image: "/og-card.png",
		imageAlt: "Blog de Lucas Coelho — escritos sobre design, produto e código",
		imageWidth: 1200,
		imageHeight: 630,
		ogType: "website",
		schema: blogSchema,
	},
	...articleSeoPages,
	...serviceSeoPages,
	"/criacao-de-sites-campinas": {
		path: "/criacao-de-sites-campinas",
		title: "Criação de Sites em Campinas | Lucas Coelho — Web Designer",
		description:
			"Criação de sites profissionais em Campinas: sites institucionais, landing pages e páginas de vendas com código sob medida, feitos para gerar clientes. Peça um orçamento pelo WhatsApp.",
		image: "/og-card.png",
		imageAlt: "Criação de sites em Campinas — Lucas Coelho, web designer",
		imageWidth: 1200,
		imageHeight: 630,
		ogType: "website",
		schema: {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "ProfessionalService",
					"@id": `${SITE_URL}/criacao-de-sites-campinas/#service`,
					name: "Criação de Sites em Campinas — Lucas Coelho",
					description:
						"Criação de sites institucionais, landing pages e páginas de vendas em Campinas, com código sob medida e foco em gerar clientes.",
					url: `${SITE_URL}/criacao-de-sites-campinas/`,
					serviceType: "Criação de sites",
					provider: person,
					areaServed: [
						{ "@type": "City", name: "Campinas" },
						{ "@type": "State", name: "São Paulo" },
						{ "@type": "Country", name: "Brasil" },
					],
					inLanguage: "pt-BR",
				},
				{
					"@type": "FAQPage",
					"@id": `${SITE_URL}/criacao-de-sites-campinas/#faq`,
					mainEntity: sitesCampinasFaq.map(item => ({
						"@type": "Question",
						name: item.question,
						acceptedAnswer: {
							"@type": "Answer",
							text: item.answer,
						},
					})),
				},
			],
		},
	},
	"/": {
		path: "/",
		title: "Lucas Coelho — Designer Digital em Campinas",
		description:
			"Designer digital e web designer em Campinas. Crio sites e landing pages, identidades visuais, produtos digitais e interfaces UX/UI com estratégia e clareza.",
		image: "/og-card.png",
		imageAlt: "Lucas Coelho — Designer Digital em Campinas",
		imageWidth: 1200,
		imageHeight: 630,
		ogType: "website",
		schema: {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "ProfilePage",
					"@id": `${SITE_URL}/#profile`,
					url: `${SITE_URL}/`,
					name: "Lucas Coelho — Designer Digital em Campinas",
					description:
						"Portfólio de Lucas Coelho, designer digital especializado em marcas, sites, produtos digitais e design systems.",
					inLanguage: "pt-BR",
					mainEntity: { "@id": `${SITE_URL}/#person` },
				},
				person,
			],
		},
	},
	"/politica-de-privacidade": {
		path: "/politica-de-privacidade",
		title: "Política de Privacidade | Lucas Coelho",
		description:
			"Saiba quais dados são tratados neste portfólio, como são utilizados e como exercer seus direitos de privacidade.",
		image: "/og-card.png",
		imageAlt: "Política de Privacidade do portfólio de Lucas Coelho",
		imageWidth: 1200,
		imageHeight: 630,
		ogType: "website",
		schema: {
			"@context": "https://schema.org",
			"@type": "WebPage",
			name: "Política de Privacidade",
			url: `${SITE_URL}/politica-de-privacidade`,
			description:
				"Informações sobre tratamento de dados pessoais no portfólio de Lucas Coelho.",
			inLanguage: "pt-BR",
			isPartOf: {
				"@type": "WebSite",
				name: "Portfólio de Lucas Coelho",
				url: `${SITE_URL}/`,
			},
		},
	},
	"/projetos/aero": {
		path: "/projetos/aero",
		title: "Product design para SaaS de gestão de projetos | Aero",
		description:
			"Estudo de caso de product design e UX/UI para o Aero, SaaS de gestão de projetos. Estratégia, interfaces keyboard-first, design system e implementação.",
		image: "/lovable-uploads/aero-project-cover.webp",
		imageAlt: "Interface do Aero Project Manager",
		imageWidth: 1024,
		imageHeight: 576,
		ogType: "article",
		schema: caseSchema(
			"Product design para SaaS de gestão de projetos | Aero",
			"Estudo de caso de product design e UX/UI para o Aero, SaaS de gestão de projetos keyboard-first.",
			"/projetos/aero",
			"/lovable-uploads/aero-project-cover.webp",
			"2025",
			["Product design", "UX/UI", "SaaS", "Design system"]
		),
	},
	"/projetos/fits-you": {
		path: "/projetos/fits-you",
		title: "Web design para cross training e Pilates | Fits You",
		description:
			"Case de design, desenvolvimento e publicação do site do Fits You Studio, em Barão Geraldo, Campinas, com modalidades, equipe, horários, localização e contato.",
		image: "/lovable-uploads/fitsyou.webp",
		imageAlt: "Interface do site Fits You Studio",
		imageWidth: 2868,
		imageHeight: 1314,
		ogType: "article",
		schema: caseSchema(
			"Web design para cross training e Pilates | Fits You",
			"Site institucional para um studio de cross training e Pilates em Barão Geraldo, Campinas.",
			"/projetos/fits-you",
			"/lovable-uploads/fitsyou.webp",
			"2026",
			["Web design", "UX/UI", "Site institucional", "Campinas"]
		),
	},
	"/projetos/pogne": {
		path: "/projetos/pogne",
		title: "Landing page para Google Ads | Pogne × Ratoeira Ads",
		description:
			"Case de landing page para a parceria entre Pogne e Ratoeira Ads. A campanha apresenta proteção de orçamento e rastreamento a alunos do Método PNG.",
		image: "/lovable-uploads/pogne.webp",
		imageAlt: "Landing page da campanha Pogne e Ratoeira Ads",
		imageWidth: 2838,
		imageHeight: 1410,
		ogType: "article",
		schema: caseSchema(
			"Landing page para Google Ads | Pogne × Ratoeira Ads",
			"Landing page de campanha com narrativa direta e foco em conversão para a parceria entre Método PNG e Ratoeira Ads.",
			"/projetos/pogne",
			"/lovable-uploads/pogne.webp",
			"2026",
			["Conversion design", "Landing page", "Web design", "UX/UI"]
		),
	},
	"/projetos/sacred-modernism": {
		path: "/projetos/sacred-modernism",
		title: "Sacred Modernism — Design System & Tokens | Lucas Coelho",
		description:
			"Case de Design System multi-tema em OKLCH: 8 famílias de cor, tokens semânticos, matriz WCAG, tipografia editorial e playground interativo.",
		image: "/lovable-uploads/sacred-modernism.webp",
		imageAlt: "Prancha do design system Sacred Modernism",
		imageWidth: 1344,
		imageHeight: 756,
		ogType: "article",
		schema: caseSchema(
			"Sacred Modernism — Design System & Tokens",
			"Arquitetura de tokens em duas camadas com OKLCH, matriz de contraste WCAG e componentes React documentados.",
			"/projetos/sacred-modernism",
			"/lovable-uploads/sacred-modernism.webp",
			"2026",
			["Design System", "Design Tokens", "UX/UI", "Acessibilidade"]
		),
	},
};

export function getSeoPage(pathname: string): SeoPage {
	const normalizedPath = pathname.replace(/\/+$/, "") || "/";
	return seoPages[normalizedPath] ?? seoPages["/"];
}

export function getBreadcrumbs(pathname: string, locale: Locale = "pt-BR"): BreadcrumbItem[] {
	const normalizedPath = pathname.replace(/\/+$/, "") || "/";
	if (normalizedPath === "/") return [];
	if (normalizedPath === "/blog") {
		return [{ name: locale === "en" ? "Home" : "Início", href: localizePath("/", locale) }, { name: "Blog" }];
	}
	if (normalizedPath.startsWith("/blog/")) {
		const article = articles.find(
			item => `/blog/${item.slug}` === normalizedPath
		);
		return [
			{ name: locale === "en" ? "Home" : "Início", href: localizePath("/", locale) },
			{ name: "Blog", href: localizePath("/blog/", locale) },
			{ name: locale === "en" ? englishArticleCopy[article?.slug ?? ""]?.title ?? article?.title ?? "Article not found" : article?.title ?? "Artigo não encontrado" },
		];
	}
	const service = getServicePages(locale).find(item => item.path === normalizedPath);
	if (service) {
		return [
			{ name: locale === "en" ? "Home" : "Início", href: localizePath("/", locale) },
			{ name: locale === "en" ? "Services" : "Serviços", href: localizePath("/#skills", locale) },
			{ name: service.label },
		];
	}
	const project = projects.find(item => item.caseUrl === normalizedPath);
	if (project) {
		return [
			{ name: locale === "en" ? "Home" : "Início", href: localizePath("/", locale) },
			{ name: locale === "en" ? "Projects" : "Projetos", href: localizePath("/#work", locale) },
			{ name: project.name },
		];
	}
	if (normalizedPath === "/criacao-de-sites-campinas") {
		return [
			{ name: locale === "en" ? "Home" : "Início", href: localizePath("/", locale) },
			{ name: locale === "en" ? "Services" : "Serviços", href: localizePath("/#skills", locale) },
			{ name: locale === "en" ? "Website design in Campinas" : "Criação de sites em Campinas" },
		];
	}
	if (normalizedPath === "/politica-de-privacidade") {
		return [
			{ name: locale === "en" ? "Home" : "Início", href: localizePath("/", locale) },
			{ name: locale === "en" ? "Privacy policy" : "Política de privacidade" },
		];
	}
	return [];
}

export function breadcrumbSchema(items: BreadcrumbItem[], currentPath: string) {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: `${SITE_URL}${item.href ?? `${currentPath}/`}`,
		})),
	};
}
