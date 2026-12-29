export type TokenStatus = "approved" | "provisional";

export interface ColorShade {
	grade: string;
	hex: string;
	oklch: string;
	isAnchor: boolean;
	cssVar: string;
}

export interface ColorFamily {
	key: string;
	name: string;
	role: string;
	roleEn: string;
	desc: string;
	descEn: string;
	status: TokenStatus;
	anchorGrade: string;
	shades: ColorShade[];
}

const GRADES = ["050", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"] as const;
type Grade = (typeof GRADES)[number];

function buildFamily(
	key: string,
	name: string,
	desc: string,
	descEn: string,
	status: TokenStatus,
	role: string,
	roleEn: string,
	anchorGrade: Grade,
	hexes: Record<Grade, string>,
	oklch: Record<Grade, string>
): ColorFamily {
	return {
		key,
		name,
		desc,
		descEn,
		status,
		role,
		roleEn,
		anchorGrade,
		shades: GRADES.map((grade) => ({
			grade,
			hex: hexes[grade],
			oklch: oklch[grade],
			isAnchor: grade === anchorGrade,
			cssVar: `--color-${key}-${grade}`,
		})),
	};
}

export const colorFamilies: ColorFamily[] = [
	buildFamily(
		"terracotta",
		"Terracotta",
		"Cor primária de ação: CTAs principais, estados ativos e links de peso.",
		"Primary action color: main CTAs, active states, and weighted links.",
		"approved",
		"Primária · Ação",
		"Primary · Action",
		"600",
		{
			"050": "#FFF4F1", "100": "#FFE4DE", "200": "#F8CABF", "300": "#E9A89A",
			"400": "#D58776", "500": "#BE6755", "600": "#8B3A2A", "700": "#7F3627",
			"800": "#5E2317", "900": "#3D1109", "950": "#1F0401",
		},
		{
			"050": "oklch(0.975 0.012 32.9)", "100": "oklch(0.940 0.031 32.9)",
			"200": "oklch(0.875 0.055 32.9)", "300": "oklch(0.790 0.080 32.9)",
			"400": "oklch(0.700 0.101 32.9)", "500": "oklch(0.610 0.114 32.9)",
			"600": "oklch(0.456 0.114 32.9)", "700": "oklch(0.430 0.105 32.9)",
			"800": "oklch(0.340 0.089 32.9)", "900": "oklch(0.250 0.071 32.9)",
			"950": "oklch(0.160 0.051 32.9)",
		}
	),
	buildFamily(
		"ancestral-gold",
		"Ancestral Gold",
		"Acento ritual: anéis de foco, bordas em hover e ícones de destaque. Nunca preenche grandes áreas.",
		"Ritual accent: focus rings, hover borders, and highlight icons. Never fills large surfaces.",
		"approved",
		"Acento · Ritual",
		"Accent · Ritual",
		"500",
		{
			"050": "#FDF6E6", "100": "#F5EBCF", "200": "#E7D5A4", "300": "#D3B870",
			"400": "#BC9A37", "500": "#C9A227", "600": "#816500", "700": "#634D00",
			"800": "#463600", "900": "#2B2000", "950": "#130C00",
		},
		{
			"050": "oklch(0.975 0.022 89.7)", "100": "oklch(0.940 0.039 89.7)",
			"200": "oklch(0.875 0.066 89.7)", "300": "oklch(0.790 0.097 89.7)",
			"400": "oklch(0.700 0.121 89.7)", "500": "oklch(0.728 0.138 89.7)",
			"600": "oklch(0.520 0.106 89.7)", "700": "oklch(0.430 0.088 89.7)",
			"800": "oklch(0.340 0.069 89.7)", "900": "oklch(0.250 0.051 89.7)",
			"950": "oklch(0.160 0.033 89.7)",
		}
	),
	buildFamily(
		"parchment",
		"Parchment",
		"Superfícies claras: substitui o branco puro por papel quente de leitura.",
		"Light surfaces: replaces pure white with warm editorial paper.",
		"approved",
		"Superfície · Claro",
		"Surface · Light",
		"050",
		{
			"050": "#FAF5EC", "100": "#EEEBE4", "200": "#DBD5CA", "300": "#C2B9AA",
			"400": "#A79D8A", "500": "#8D826D", "600": "#726754", "700": "#584E3D",
			"800": "#3F3729", "900": "#262116", "950": "#100D06",
		},
		{
			"050": "oklch(0.972 0.013 82.4)", "100": "oklch(0.940 0.009 82.4)",
			"200": "oklch(0.875 0.016 82.4)", "300": "oklch(0.790 0.023 82.4)",
			"400": "oklch(0.700 0.029 82.4)", "500": "oklch(0.610 0.033 82.4)",
			"600": "oklch(0.520 0.033 82.4)", "700": "oklch(0.430 0.030 82.4)",
			"800": "oklch(0.340 0.026 82.4)", "900": "oklch(0.250 0.020 82.4)",
			"950": "oklch(0.160 0.015 82.4)",
		}
	),
	buildFamily(
		"warm-neutral",
		"Warm Neutral",
		"Neutros aquecidos para tipografia, divisórias-fio e fundos noturnos.",
		"Warm neutrals for typography, hairline borders, and nocturnal sections.",
		"approved",
		"Neutro · Texto",
		"Neutral · Ink",
		"900",
		{
			"050": "#F9F6F3", "100": "#EEEBE5", "200": "#DBD5CB", "300": "#C3B9AB",
			"400": "#A89D8B", "500": "#8E816E", "600": "#736754", "700": "#594E3D",
			"800": "#3F3729", "900": "#2A2318", "950": "#0D0B08",
		},
		{
			"050": "oklch(0.975 0.005 78.8)", "100": "oklch(0.940 0.009 78.8)",
			"200": "oklch(0.875 0.016 78.8)", "300": "oklch(0.790 0.023 78.8)",
			"400": "oklch(0.700 0.029 78.8)", "500": "oklch(0.610 0.033 78.8)",
			"600": "oklch(0.520 0.033 78.8)", "700": "oklch(0.430 0.030 78.8)",
			"800": "oklch(0.340 0.025 78.8)", "900": "oklch(0.261 0.022 78.8)",
			"950": "oklch(0.151 0.007 79.1)",
		}
	),
	buildFamily(
		"ember",
		"Ember",
		"Família funcional para erros, alertas destrutivos e validação crítica.",
		"Functional family for errors, destructive alerts, and critical validation.",
		"provisional",
		"Funcional · Erro",
		"Functional · Error",
		"600",
		{
			"050": "#FFF4F2", "100": "#FFE4DF", "200": "#FFC6BB", "300": "#F4A394",
			"400": "#E17F6E", "500": "#CA5D4C", "600": "#A33A2B", "700": "#892B1E",
			"800": "#65190F", "900": "#430904", "950": "#220100",
		},
		{
			"050": "oklch(0.975 0.012 30.8)", "100": "oklch(0.940 0.030 30.8)",
			"200": "oklch(0.875 0.067 30.8)", "300": "oklch(0.790 0.099 30.8)",
			"400": "oklch(0.700 0.125 30.8)", "500": "oklch(0.610 0.142 30.8)",
			"600": "oklch(0.495 0.142 30.8)", "700": "oklch(0.430 0.131 30.8)",
			"800": "oklch(0.340 0.111 30.8)", "900": "oklch(0.250 0.088 30.8)",
			"950": "oklch(0.160 0.063 30.8)",
		}
	),
	buildFamily(
		"sun",
		"Sun",
		"Família funcional para avisos, confirmações pendentes e atenção.",
		"Functional family for warnings, pending confirmations, and caution.",
		"provisional",
		"Funcional · Aviso",
		"Functional · Warning",
		"500",
		{
			"050": "#FFF5E8", "100": "#FAE9CF", "200": "#EED1A6", "300": "#DDB373",
			"400": "#C8943D", "500": "#C58A16", "600": "#8B5F00", "700": "#6B4800",
			"800": "#4C3200", "900": "#2F1E00", "950": "#150B00",
		},
		{
			"050": "oklch(0.975 0.021 77.1)", "100": "oklch(0.940 0.038 77.1)",
			"200": "oklch(0.875 0.065 77.1)", "300": "oklch(0.790 0.095 77.1)",
			"400": "oklch(0.700 0.120 77.1)", "500": "oklch(0.675 0.136 77.1)",
			"600": "oklch(0.520 0.109 77.1)", "700": "oklch(0.430 0.090 77.1)",
			"800": "oklch(0.340 0.071 77.1)", "900": "oklch(0.250 0.052 77.1)",
			"950": "oklch(0.160 0.033 77.1)",
		}
	),
	buildFamily(
		"river",
		"River",
		"Família funcional para mensagens de contexto, links informativos e status.",
		"Functional family for context messages, informational links, and status.",
		"provisional",
		"Funcional · Info",
		"Functional · Info",
		"600",
		{
			"050": "#F0F8FB", "100": "#DFEEF3", "200": "#C2DBE3", "300": "#9DC2CD",
			"400": "#79A7B5", "500": "#578C9C", "600": "#2F6473", "700": "#275765",
			"800": "#163E49", "900": "#08262E", "950": "#011015",
		},
		{
			"050": "oklch(0.975 0.010 218.8)", "100": "oklch(0.940 0.017 218.8)",
			"200": "oklch(0.875 0.029 218.8)", "300": "oklch(0.790 0.043 218.8)",
			"400": "oklch(0.700 0.054 218.8)", "500": "oklch(0.610 0.061 218.8)",
			"600": "oklch(0.473 0.061 218.8)", "700": "oklch(0.430 0.056 218.8)",
			"800": "oklch(0.340 0.048 218.8)", "900": "oklch(0.250 0.038 218.8)",
			"950": "oklch(0.160 0.027 218.8)",
		}
	),
	buildFamily(
		"forest",
		"Forest",
		"Família funcional para confirmações de sucesso e estados positivos.",
		"Functional family for success confirmations and positive states.",
		"provisional",
		"Funcional · Sucesso",
		"Functional · Success",
		"600",
		{
			"050": "#F1F8F3", "100": "#E2EFE6", "200": "#C2DFCB", "300": "#9BC6A9",
			"400": "#72A984", "500": "#518B64", "600": "#3F6B4F", "700": "#2F543D",
			"800": "#20402C", "900": "#12291A", "950": "#06140B",
		},
		{
			"050": "oklch(0.975 0.010 151.0)", "100": "oklch(0.940 0.018 151.0)",
			"200": "oklch(0.875 0.035 151.0)", "300": "oklch(0.790 0.052 151.0)",
			"400": "oklch(0.700 0.066 151.0)", "500": "oklch(0.610 0.072 151.0)",
			"600": "oklch(0.492 0.065 151.0)", "700": "oklch(0.420 0.058 151.0)",
			"800": "oklch(0.340 0.051 151.0)", "900": "oklch(0.250 0.041 151.0)",
			"950": "oklch(0.160 0.029 151.0)",
		}
	),
];

export type DsTheme = "light" | "dark";

export interface SemanticToken {
	path: string;
	foundationRef: string;
	hex: string;
	desc: string;
	descEn: string;
	category: "background" | "surface" | "text" | "border" | "action" | "feedback";
}

export const semanticTokens: Record<DsTheme, SemanticToken[]> = {
	light: [
		{ path: "background.canvas", foundationRef: "{color.base.parchment.050}", hex: "#FAF5EC", desc: "Fundo principal das páginas.", descEn: "Main page canvas.", category: "background" },
		{ path: "background.subtle", foundationRef: "{color.base.parchment.100}", hex: "#EEEBE4", desc: "Fundo secundário de baixa ênfase.", descEn: "Low-emphasis secondary background.", category: "background" },
		{ path: "background.inverse", foundationRef: "{color.base.warm-neutral.950}", hex: "#0D0B08", desc: "Fundo de alto contraste ou seção invertida.", descEn: "High-contrast nocturnal section.", category: "background" },
		{ path: "background.brand", foundationRef: "{color.base.terracotta.600}", hex: "#8B3A2A", desc: "Fundo institucional de marca.", descEn: "Brand surface.", category: "background" },
		{ path: "surface.default", foundationRef: "{color.base.parchment.050}", hex: "#FAF5EC", desc: "Superfície padrão de cards e painéis.", descEn: "Default card and panel surface.", category: "surface" },
		{ path: "surface.raised", foundationRef: "#FFFFFF", hex: "#FFFFFF", desc: "Superfície elevada para eventos e leitura.", descEn: "Elevated surface for events and reading.", category: "surface" },
		{ path: "surface.inverse", foundationRef: "{color.base.warm-neutral.900}", hex: "#2A2318", desc: "Superfície escura elevada.", descEn: "Dark elevated surface.", category: "surface" },
		{ path: "text.primary", foundationRef: "{color.base.warm-neutral.950}", hex: "#0D0B08", desc: "Texto principal.", descEn: "Primary body and heading ink.", category: "text" },
		{ path: "text.secondary", foundationRef: "{color.base.warm-neutral.800}", hex: "#3F3729", desc: "Texto secundário.", descEn: "Secondary copy.", category: "text" },
		{ path: "text.tertiary", foundationRef: "{color.base.warm-neutral.700}", hex: "#594E3D", desc: "Metadados e legendas.", descEn: "Metadata and captions.", category: "text" },
		{ path: "text.brand", foundationRef: "{color.base.terracotta.700}", hex: "#7F3627", desc: "Links e texto de marca.", descEn: "Brand links and emphasis.", category: "text" },
		{ path: "border.subtle", foundationRef: "{color.base.warm-neutral.200}", hex: "#DBD5CB", desc: "Divisória-fio discreta.", descEn: "Subtle hairline divider.", category: "border" },
		{ path: "border.focus", foundationRef: "{color.base.ancestral-gold.600}", hex: "#816500", desc: "Anel de foco acessível.", descEn: "Accessible focus ring.", category: "border" },
		{ path: "action.primary.default", foundationRef: "{color.base.terracotta.600}", hex: "#8B3A2A", desc: "Ação primária padrão.", descEn: "Primary CTA default.", category: "action" },
		{ path: "action.primary.hover", foundationRef: "{color.base.terracotta.700}", hex: "#7F3627", desc: "Ação primária em hover.", descEn: "Primary CTA hover.", category: "action" },
		{ path: "action.secondary.default", foundationRef: "{color.base.ancestral-gold.600}", hex: "#816500", desc: "Ação secundária ritual.", descEn: "Ritual secondary action.", category: "action" },
		{ path: "feedback.success.default", foundationRef: "{color.base.forest.600}", hex: "#3F6B4F", desc: "Confirmação e sucesso.", descEn: "Success feedback.", category: "feedback" },
		{ path: "feedback.warning.default", foundationRef: "{color.base.sun.600}", hex: "#8B5F00", desc: "Aviso e atenção.", descEn: "Warning feedback.", category: "feedback" },
		{ path: "feedback.error.default", foundationRef: "{color.base.ember.600}", hex: "#A33A2B", desc: "Erro e validação crítica.", descEn: "Error feedback.", category: "feedback" },
	],
	dark: [
		{ path: "background.canvas", foundationRef: "{color.base.warm-neutral.950}", hex: "#0D0B08", desc: "Fundo noturno de vela.", descEn: "Nocturnal candlelit canvas.", category: "background" },
		{ path: "background.subtle", foundationRef: "{color.base.warm-neutral.900}", hex: "#2A2318", desc: "Fundo secundário escuro.", descEn: "Secondary dark background.", category: "background" },
		{ path: "background.inverse", foundationRef: "{color.base.parchment.050}", hex: "#FAF5EC", desc: "Seção clara invertida.", descEn: "Inverse light section.", category: "background" },
		{ path: "background.brand", foundationRef: "{color.base.terracotta.600}", hex: "#8B3A2A", desc: "Fundo institucional de marca.", descEn: "Brand surface.", category: "background" },
		{ path: "surface.default", foundationRef: "{color.base.warm-neutral.900}", hex: "#2A2318", desc: "Superfície padrão escura.", descEn: "Default dark card surface.", category: "surface" },
		{ path: "surface.raised", foundationRef: "{color.base.warm-neutral.800}", hex: "#3F3729", desc: "Superfície escura elevada.", descEn: "Elevated dark surface.", category: "surface" },
		{ path: "surface.inverse", foundationRef: "{color.base.parchment.050}", hex: "#FAF5EC", desc: "Superfície clara invertida.", descEn: "Inverse light surface.", category: "surface" },
		{ path: "text.primary", foundationRef: "{color.base.parchment.050}", hex: "#FAF5EC", desc: "Texto principal sobre escuro.", descEn: "Primary ink on dark.", category: "text" },
		{ path: "text.secondary", foundationRef: "{color.base.parchment.200}", hex: "#DBD5CA", desc: "Texto secundário.", descEn: "Secondary copy.", category: "text" },
		{ path: "text.tertiary", foundationRef: "{color.base.parchment.400}", hex: "#A79D8A", desc: "Metadados e legendas.", descEn: "Metadata and captions.", category: "text" },
		{ path: "text.brand", foundationRef: "{color.base.terracotta.300}", hex: "#E9A89A", desc: "Links sobre fundo escuro.", descEn: "Brand links on dark.", category: "text" },
		{ path: "border.subtle", foundationRef: "{color.base.warm-neutral.800}", hex: "#3F3729", desc: "Divisória-fio escura.", descEn: "Dark hairline divider.", category: "border" },
		{ path: "border.focus", foundationRef: "{color.base.ancestral-gold.500}", hex: "#C9A227", desc: "Anel de foco dourado.", descEn: "Gold focus ring.", category: "border" },
		{ path: "action.primary.default", foundationRef: "{color.base.terracotta.500}", hex: "#BE6755", desc: "Ação primária em modo escuro.", descEn: "Primary CTA in dark mode.", category: "action" },
		{ path: "action.primary.hover", foundationRef: "{color.base.terracotta.400}", hex: "#D58776", desc: "Ação primária em hover.", descEn: "Primary CTA hover.", category: "action" },
		{ path: "action.secondary.default", foundationRef: "{color.base.ancestral-gold.500}", hex: "#C9A227", desc: "Ação secundária dourada.", descEn: "Gold secondary action.", category: "action" },
		{ path: "feedback.success.default", foundationRef: "{color.base.forest.400}", hex: "#72A984", desc: "Sucesso legível no escuro.", descEn: "Dark-mode success.", category: "feedback" },
		{ path: "feedback.warning.default", foundationRef: "{color.base.sun.400}", hex: "#C8943D", desc: "Aviso legível no escuro.", descEn: "Dark-mode warning.", category: "feedback" },
		{ path: "feedback.error.default", foundationRef: "{color.base.ember.400}", hex: "#E17F6E", desc: "Erro legível no escuro.", descEn: "Dark-mode error.", category: "feedback" },
	],
};

function relativeLuminance(hex: string): number {
	const clean = hex.replace("#", "");
	const r = parseInt(clean.slice(0, 2), 16) / 255;
	const g = parseInt(clean.slice(2, 4), 16) / 255;
	const b = parseInt(clean.slice(4, 6), 16) / 255;
	const toLinear = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
	return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function contrastRatio(hex1: string, hex2: string): number {
	const l1 = relativeLuminance(hex1);
	const l2 = relativeLuminance(hex2);
	const lighter = Math.max(l1, l2);
	const darker = Math.min(l1, l2);
	return (lighter + 0.05) / (darker + 0.05);
}

export function rateContrast(ratio: number): "AAA" | "AA" | "AA Large" | "Fail" {
	if (ratio >= 7) return "AAA";
	if (ratio >= 4.5) return "AA";
	if (ratio >= 3) return "AA Large";
	return "Fail";
}

export const contrastCols = [
	{ role: "background.canvas", label: "parchment.050", hex: "#FAF5EC" },
	{ role: "background.subtle", label: "parchment.100", hex: "#EEEBE4" },
	{ role: "surface.inverse", label: "warm-neutral.900", hex: "#2A2318" },
	{ role: "background.inverse", label: "warm-neutral.950", hex: "#0D0B08" },
	{ role: "background.brand", label: "terracotta.600", hex: "#8B3A2A" },
];

export const contrastRows = [
	{ role: "text.primary", label: "warm-neutral.950", hex: "#0D0B08" },
	{ role: "text.secondary", label: "warm-neutral.800", hex: "#3F3729" },
	{ role: "text.tertiary", label: "warm-neutral.700", hex: "#594E3D" },
	{ role: "text.brand", label: "terracotta.700", hex: "#7F3627" },
	{ role: "text.disabled", label: "warm-neutral.500", hex: "#8E816E" },
	{ role: "text.inverse", label: "parchment.050", hex: "#FAF5EC" },
];

export const typographyCompositions = [
	{ name: "display-large", font: "Cormorant Garamond", family: "'Cormorant Garamond', Georgia, serif", sizePx: 80, weight: 300, tracking: "-0.02em", lineHeight: 1.1 },
	{ name: "display-medium", font: "Cormorant Garamond", family: "'Cormorant Garamond', Georgia, serif", sizePx: 48, weight: 400, tracking: "-0.02em", lineHeight: 1.1 },
	{ name: "heading-large", font: "Cormorant Garamond", family: "'Cormorant Garamond', Georgia, serif", sizePx: 40, weight: 500, tracking: "-0.02em", lineHeight: 1.2 },
	{ name: "heading-medium", font: "Cormorant Garamond", family: "'Cormorant Garamond', Georgia, serif", sizePx: 32, weight: 500, tracking: "0em", lineHeight: 1.25 },
	{ name: "body-large", font: "Inter", family: "'Inter', system-ui, sans-serif", sizePx: 18, weight: 400, tracking: "0em", lineHeight: 1.65 },
	{ name: "body-medium", font: "Inter", family: "'Inter', system-ui, sans-serif", sizePx: 16, weight: 400, tracking: "0em", lineHeight: 1.6 },
	{ name: "label-medium", font: "Inter", family: "'Inter', system-ui, sans-serif", sizePx: 14, weight: 500, tracking: "0.08em", lineHeight: 1.25 },
];

export const spaceTokens = [
	{ name: "050", px: 4 },
	{ name: "100", px: 8 },
	{ name: "200", px: 16 },
	{ name: "300", px: 24 },
	{ name: "400", px: 32 },
	{ name: "600", px: 48 },
	{ name: "800", px: 64 },
	{ name: "1000", px: 80 },
	{ name: "1200", px: 96 },
	{ name: "1600", px: 128 },
];

export const radiusTokens = [
	{ name: "none", value: "0px", use: "Divisórias", useEn: "Dividers" },
	{ name: "050", value: "2px", valueNote: "Botões, inputs, glass", valueNoteEn: "Buttons, inputs, glass" },
	{ name: "100", value: "4px", valueNote: "Badges e tags", valueNoteEn: "Badges & tags" },
	{ name: "200", value: "8px", valueNote: "Cards de evento", valueNoteEn: "Event cards" },
	{ name: "300", value: "12px", valueNote: "Modais e drawers", valueNoteEn: "Modals & drawers" },
	{ name: "pill", value: "999px", valueNote: "Filtros em pílula", valueNoteEn: "Filter pills" },
];

export const durationTokens = [
	{ name: "fast", ms: 150, note: "Hover e foco", noteEn: "Hover & focus" },
	{ name: "moderate", ms: 250, note: "Tabs e menus", noteEn: "Tabs & menus" },
	{ name: "slow", ms: 500, note: "Fade do hero", noteEn: "Hero fade" },
	{ name: "deliberate", ms: 700, note: "Transições editoriais", noteEn: "Editorial transitions" },
	{ name: "ambient", ms: 1200, note: "Atmosfera de vela", noteEn: "Candlelight atmosphere" },
];

export const easingTokens = [
	{ name: "standard", value: "cubic-bezier(0.2, 0, 0, 1)" },
	{ name: "enter", value: "cubic-bezier(0, 0, 0, 1)" },
	{ name: "exit", value: "cubic-bezier(0.3, 0, 1, 1)" },
	{ name: "emphasized", value: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
];

export const shadowTokens = [
	{ name: "low", css: "0px 2px 8px 0px rgba(13, 11, 8, 0.12)" },
	{ name: "medium", css: "0px 8px 24px -4px rgba(13, 11, 8, 0.16)" },
	{ name: "high", css: "0px 20px 48px -8px rgba(13, 11, 8, 0.24)" },
	{ name: "focus", css: "0px 0px 0px 3px rgba(201, 162, 39, 0.40)" },
];

export const zIndexTokens = [
	{ name: "base", value: 0 },
	{ name: "raised", value: 10 },
	{ name: "dropdown", value: 30 },
	{ name: "sticky", value: 40 },
	{ name: "header", value: 50 },
	{ name: "overlay", value: 60 },
	{ name: "modal", value: 70 },
	{ name: "toast", value: 80 },
];
