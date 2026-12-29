import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CaseQuickRead } from "@/components/CaseQuickRead";
import { SacredModernismExplorer } from "@/components/SacredModernismExplorer";
import { getBreadcrumbs } from "@/data/seo";
import { contactEmail } from "@/data/site";
import { localizePath } from "@/i18n/locale";
import { useLocale } from "@/i18n/useTranslations";
import "./sacred-modernism.css";

gsap.registerPlugin(ScrollTrigger);

export function SacredModernismCaseStudy() {
	const locale = useLocale();
	const en = locale === "en";
	const caseRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	useLayoutEffect(() => {
		const root = caseRef.current;
		if (!root) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const context = gsap.context(() => {
			gsap.from(".ds-hero-reveal", {
				opacity: 0,
				y: 28,
				duration: 0.85,
				stagger: 0.08,
				ease: "power3.out",
			});

			gsap.utils.toArray<HTMLElement>(".ds-story-block").forEach((block) => {
				gsap.from(block, {
					opacity: 0,
					y: 36,
					duration: 0.8,
					ease: "power3.out",
					scrollTrigger: {
						trigger: block,
						start: "top 84%",
						once: true,
					},
				});
			});
		}, caseRef);

		return () => context.revert();
	}, []);

	return (
		<div ref={caseRef} className="ds-case">
			<header className="ds-case-header">
				<a href={localizePath("/#work", locale)}>
					<ArrowLeft size={14} aria-hidden="true" />
					<span>{en ? "Back to selected work" : "Voltar aos trabalhos"}</span>
				</a>
				<span>Design System · Case Study</span>
			</header>

			<Breadcrumbs
				items={getBreadcrumbs("/projetos/sacred-modernism", locale)}
				className="ds-breadcrumbs"
			/>

			<section className="ds-hero">
				<div>
					<h1 className="ds-hero-title ds-hero-reveal">
						Sacred <em>Modernism</em>
					</h1>
					<p className="ds-hero-lead ds-hero-reveal">
						{en
							? "A two-tier design system built in OKLCH for T. U. Senhora do Rosário, uniting an editorial public portal and a member application under one token contract, WCAG contrast guarantees, and zero template compromises."
							: "Design system em duas camadas construído em OKLCH para o T. U. Senhora do Rosário, unindo um portal editorial e uma aplicação de membros sob um único contrato de tokens, contraste WCAG validado e zero aparência de template."}
					</p>

					<dl className="ds-hero-facts ds-hero-reveal">
						<div>
							<dt>{en ? "Role" : "Papel"}</dt>
							<dd>{en ? "Design Systems Lead" : "Design Systems & UI"}</dd>
						</div>
						<div>
							<dt>{en ? "Architecture" : "Arquitetura"}</dt>
							<dd>OKLCH · Semantic JSON</dd>
						</div>
						<div>
							<dt>{en ? "Tooling" : "Ferramentas"}</dt>
							<dd>Figma · Storybook · React</dd>
						</div>
						<div>
							<dt>{en ? "Year" : "Ano"}</dt>
							<dd>2026</dd>
						</div>
					</dl>
				</div>

				<div className="ds-hero-media ds-hero-reveal">
					<img
						src="/lovable-uploads/sacred-modernism.webp"
						alt={
							en
								? "Sacred Modernism design system material board with Terracotta, Ancestral Gold, Parchment, and editorial serif specimen"
								: "Prancha do design system Sacred Modernism com Terracotta, Ancestral Gold, Parchment e espécime tipográfico"
						}
						width="1344"
						height="756"
					/>
				</div>
			</section>

			<main className="ds-main">
				<div className="ds-quickread-wrap">
					<CaseQuickRead
						id="sacred-modernism-quick-read"
						locale={locale}
						intro={
							en
								? "Built a multi-theme design system from scratch: 8 perceptual OKLCH color families, 19 semantic roles per theme, automated WCAG contrast validation, editorial typography scale, motion tokens, and documented React components."
								: "Estruturei um design system multi-tema do zero: 8 famílias perceptuais em OKLCH, 19 papéis semânticos por tema, matriz de contraste WCAG, escala tipográfica editorial, tokens de motion e componentes React documentados."
						}
						items={[
							{
								label: en ? "Color system" : "Sistema de cores",
								value: en ? "8 OKLCH ramps (050–950)" : "8 rampas OKLCH (050–950)",
							},
							{
								label: en ? "Themes" : "Temas",
								value: en ? "Parchment Light & Nocturnal Dark" : "Parchment Claro & Noturno Escuro",
							},
							{
								label: en ? "Typography" : "Tipografia",
								value: "Cormorant Garamond + Inter",
							},
							{
								label: en ? "Governance" : "Governança",
								value: "DESIGN.md · Figcraft · Storybook",
							},
						]}
					/>
				</div>

				<div className="ds-narrative">
					<article className="ds-story-block">
						<h2>{en ? "Why build a system instead of picking a UI kit" : "Por que construir um sistema em vez de adotar um UI kit"}</h2>
						<div className="ds-story-copy">
							<p>
								{en
									? "The project needed to serve two very different surfaces with the same identity: an editorial public portal focused on calm reading, and a dense operational portal for members and administrators. Off-the-shelf UI kits pushed the product toward generic SaaS aesthetics—cool grays, pill badges everywhere, and 12px cards nested inside cards."
									: "O projeto precisava atender duas superfícies opostas com a mesma identidade: um portal público editorial focado em leitura calma e uma área operacional para membros e administração. Bibliotecas prontas empurravam a interface para a estética genérica de SaaS — cinzas frios, cards aninhados e cantos arredondados em excesso."}
							</p>
							<p>
								{en
									? "To keep both surfaces coherent, I authored Sacred Modernism as a strict visual and technical contract. Warm parchment (#FAF5EC) replaces pure white, nocturnal charcoal (#0D0B08) grounds high-contrast sections, and minimal 2px–6px radii keep the layout grounded."
									: "Para manter as duas pontas coerentes, defini o Sacred Modernism como um contrato visual e técnico rígido. O creme Parchment (#FAF5EC) substitui o branco puro, o preto noturno (#0D0B08) sustenta as seções de alto contraste e raios contidos de 2px a 6px mantêm a geometria firme."}
							</p>
						</div>
					</article>

					<article className="ds-story-block">
						<h2>{en ? "Two-tier token architecture in OKLCH" : "Arquitetura de tokens em duas camadas com OKLCH"}</h2>
						<div className="ds-story-copy">
							<p>
								{en
									? "Instead of picking hex codes by eye, all 8 color families were generated along perceptual OKLCH curves from grade 050 to 950. Each family preserves consistent lightness steps across hues, so Terracotta 600, River 600, and Forest 600 carry the same visual weight."
									: "Em vez de escolher hexadecimais no olho, todas as 8 famílias de cor foram construídas em curvas perceptuais OKLCH do grau 050 ao 950. Cada família mantém degraus equivalentes de luminosidade entre matizes distintos, garantindo que Terracotta 600, River 600 e Forest 600 tenham o mesmo peso visual."}
							</p>
							<ul className="ds-story-list">
								<li>
									<strong>{en ? "Foundation tier:" : "Camada de fundação:"}</strong>{" "}
									{en
										? "4 approved brand families (Terracotta, Ancestral Gold, Parchment, Warm Neutral) and 4 functional families (Ember, Sun, River, Forest)."
										: "4 famílias aprovadas da marca (Terracotta, Ancestral Gold, Parchment, Warm Neutral) e 4 famílias funcionais (Ember, Sun, River, Forest)."}
								</li>
								<li>
									<strong>{en ? "Semantic tier:" : "Camada semântica:"}</strong>{" "}
									{en
										? "Tokens like background.canvas, text.primary, and action.primary.default point to foundation grades and swap cleanly between Light and Dark themes."
										: "Papéis como background.canvas, text.primary e action.primary.default apontam para graus da fundação e alternam entre os temas claro e noturno sem alterar componentes."}
								</li>
								<li>
									<strong>{en ? "Contrast gate:" : "Barreira de contraste:"}</strong>{" "}
									{en
										? "Every text-on-surface pair is measured against WCAG AA/AAA ratios before entering component specifications."
										: "Cada par de texto sobre superfície passa por verificação de razão WCAG AA/AAA antes de entrar nos componentes."}
								</li>
							</ul>
						</div>
					</article>

					<article className="ds-story-block">
						<h2>{en ? "The Rare Gold Rule and editorial hierarchy" : "The Rare Gold Rule e hierarquia tipográfica"}</h2>
						<div className="ds-story-copy">
							<p>
								{en
									? "Gold loses authority the moment it fills large backgrounds. The system enforces a strict rule: Terracotta (#8B3A2A) owns primary actions, while Ancestral Gold (#C9A227) is reserved for keyboard focus rings, hover hairlines, and small ritual accents."
									: "O dourado perde força no instante em que preenche fundos grandes. O sistema impõe uma regra clara: Terracotta (#8B3A2A) responde pelas ações primárias, enquanto Ancestral Gold (#C9A227) fica restrito a anéis de foco no teclado, bordas em hover e pequenos acentos."}
							</p>
							<p>
								{en
									? "Typography follows the same discipline. Cormorant Garamond carries display and section titles with light editorial weight (300–500), while Inter handles body copy, tabular numbers, and form controls at comfortable 16px–18px reading sizes."
									: "A tipografia segue a mesma divisão de papéis. Cormorant Garamond conduz aberturas e títulos com peso editorial leve (300–500), enquanto Inter assume leitura contínua, dados tabulares e controles de formulário."}
							</p>
						</div>
					</article>
				</div>

				<section className="ds-explorer-section" aria-label={en ? "Interactive Design System Explorer" : "Explorador Interativo do Design System"}>
					<div className="ds-explorer-intro">
						<h2>{en ? "Explore the live system" : "Explore o sistema em funcionamento"}</h2>
						<p>
							{en
								? "Below is a working interactive replica of the Design System documentation built for the project. Switch between Light and Dark themes, copy any hex or CSS variable, test contrast ratios, trigger motion curves, and interact with real components."
								: "Abaixo está uma réplica funcional da documentação do Design System criada para o projeto. Alterne entre os temas Claro e Noturno, copie qualquer hex ou variável CSS, inspecione a matriz de contraste, dispare os tokens de motion e teste os componentes ao vivo."}
						</p>
					</div>

					<SacredModernismExplorer />
				</section>

				<section className="ds-closing" aria-label={en ? "Next step" : "Próximo passo"}>
					<div>
						<h2>{en ? "Need a scalable design system for your product?" : "Precisa estruturar um Design System para o seu produto?"}</h2>
						<p>
							{en
								? "I design token architectures, accessible component libraries, and Figma-to-code documentation built to hold up in production."
								: "Projeto arquiteturas de tokens, bibliotecas de componentes acessíveis e documentação Figma-para-código pensadas para produção."}
						</p>
					</div>
					<div className="ds-closing-actions">
						<a href={`mailto:${contactEmail}`} className="ds-cta-primary">
							<span>{en ? "Start a conversation" : "Conversar sobre um projeto"}</span>
							<ArrowUpRight size={15} aria-hidden="true" />
						</a>
						<a href={localizePath("/#work", locale)} className="ds-cta-secondary">
							<span>{en ? "View other work" : "Ver outros trabalhos"}</span>
						</a>
					</div>
				</section>
			</main>

			<footer className="ds-case-footer">
				<span>Lucas Coelho · Digital Designer</span>
				<span>Sacred Modernism · Design System / 2026</span>
			</footer>
		</div>
	);
}
