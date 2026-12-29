export interface Project {
	id: string;
	name: string;
	subtitle: string;
	type: string;
	year: string;
	url: string;
	caseUrl?: string;
	image: string;
	description: string;
}

export const projects: Project[] = [
	{
		id: "aero",
		name: "Aero Project Manager",
		subtitle: "Branding — UI — Art Direction",
		type: "Dashboard / SaaS",
		year: "2025",
		url: "https://aeroprojectmanager.netlify.app/dashboard",
		caseUrl: "/projetos/aero",
		image: "/lovable-uploads/aero-project-cover.webp",
		description:
			"Concepção de marca, direção visual e interface para uma plataforma de gestão de projetos.",
	},
	{
		id: "fitsyou",
		name: "Fits You Studio",
		subtitle: "Design — UX/UI — Desenvolvimento",
		type: "Website / Cross Training & Pilates",
		year: "2026",
		url: "https://fitsyou.com.br",
		caseUrl: "/projetos/fits-you",
		image: "/lovable-uploads/fitsyou.webp",
		description:
			"Design, desenvolvimento e publicação do site institucional do estúdio, com suas modalidades de cross training e Pilates, estrutura, horários e formas de contato.",
	},
	{
		id: "pogne",
		name: "Pogne · Ratoeira Ads",
		subtitle: "Landing Page — Funnel",
		type: "High-ticket / Marketing",
		year: "2026",
		url: "https://pogne.ratoeiraadsoficial.com.br",
		caseUrl: "/projetos/pogne",
		image: "/lovable-uploads/pogne.webp",
		description:
			"Experiência de campanha para organizar uma oferta de alto valor em uma narrativa direta e orientada à conversão.",
	},
	{
		id: "sacred-modernism",
		name: "Sacred Modernism · Design System",
		subtitle: "Design System — Tokens — UX/UI",
		type: "Design System / Arquitetura",
		year: "2026",
		url: "/projetos/sacred-modernism",
		caseUrl: "/projetos/sacred-modernism",
		image: "/lovable-uploads/sacred-modernism.webp",
		description:
			"Design system multi-tema em OKLCH com 8 famílias de cor, tokens semânticos, matriz WCAG, escala tipográfica editorial e componentes React documentados.",
	},
];
