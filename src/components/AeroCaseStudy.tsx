import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactEmail } from "@/data/site";
import { AeroHeroScene } from "@/components/AeroHeroScene";
import { AeroInteractivePanel } from "@/components/AeroInteractivePanel";
import { AeroDesignSystemPanel } from "@/components/AeroDesignSystemPanel";
import { CaseQuickRead } from "@/components/CaseQuickRead";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getBreadcrumbs } from "@/data/seo";
import { localizePath } from "@/i18n/locale";
import { useLocale } from "@/i18n/useTranslations";

gsap.registerPlugin(ScrollTrigger);

const panels = [
	{
		src: "/cases/aero/01-abertura.png",
		alt: "Abertura do case Aero com resumo, papel, duração e imagem do produto.",
	},
	{
		src: "/cases/aero/02-desafio.png",
		alt: "O desafio do Aero: muitos cliques, troca de contexto e excesso visual.",
	},
	{
		src: "/cases/aero/03-principios.png",
		alt: "Princípios do produto: fricção zero, densidade útil e keyboard-first.",
	},
	{
		src: "/cases/aero/04-publicos.png",
		alt: "Necessidades de builders e product managers consideradas no Aero.",
	},
	{
		src: "/cases/aero/05-command-menu.png",
		alt: "Command Menu criado para acessar ações e destinos rapidamente.",
	},
	{
		src: "/cases/aero/06-drawer.png",
		alt: "Drawer lateral que preserva o contexto do quadro durante a edição.",
	},
	{
		src: "/cases/aero/07-design-system.png",
		alt: "Sistema visual do Aero com superfícies escuras e cores semânticas.",
	},
	{
		src: "/cases/aero/08-implementacao.png",
		alt: "Stack de implementação e recursos de acessibilidade do Aero.",
	},
	{
		src: "/cases/aero/09-aprendizados.png",
		alt: "Aprendizados do projeto autoral Aero.",
	},
	{
		src: "/cases/aero/10-encerramento.png",
		alt: "Encerramento do case Aero e endereço do produto publicado.",
	},
];

const interactivePanels = {
	1: "challenge",
	2: "principles",
	3: "audiences",
	8: "learnings",
} as const;

export function AeroCaseStudy() {
	const locale = useLocale();
	const en = locale === "en";
	const caseRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	useLayoutEffect(() => {
		const root = caseRef.current;
		if (!root) return;

		const reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)"
		).matches;
		if (reducedMotion) return;

		const context = gsap.context(() => {
			const opening = gsap.timeline({ defaults: { ease: "power3.out" } });
			opening
				.from(".aero-case-header", { opacity: 0, y: -24, duration: 0.7 })
				.from(
					".aero-hero-reveal",
					{ opacity: 0, yPercent: 110, duration: 1, stagger: 0.09 },
					"-=0.35"
				)
				.from(
					".aero-case-lead",
					{ opacity: 0, y: 28, duration: 0.8 },
					"-=0.55"
				)
				.from(
					".aero-case-facts > div",
					{ opacity: 0, y: 20, duration: 0.55, stagger: 0.07 },
					"-=0.4"
				)
				.from(
					".aero-case-actions > a",
					{ opacity: 0, y: 18, duration: 0.55, stagger: 0.08 },
					"-=0.35"
				)
				.from(
					".aero-3d-scene",
					{ opacity: 0, scale: 0.88, rotateY: -12, duration: 1.25 },
					0.25
				);

			gsap.from(".aero-case-intro > *", {
				scrollTrigger: {
					trigger: ".aero-case-intro",
					start: "top 78%",
					once: true,
				},
				opacity: 0,
				y: 55,
				duration: 0.85,
				stagger: 0.12,
				ease: "power3.out",
			});

			gsap.utils.toArray<HTMLElement>(".aero-gallery-item").forEach(
				(panel, index) => {
					gsap.fromTo(
						panel,
						{
							opacity: 0,
							y: 95,
							scale: 0.955,
							rotateX: index % 2 === 0 ? 3.5 : -3.5,
						},
						{
							scrollTrigger: {
								trigger: panel,
								start: "top 88%",
								end: "top 42%",
								scrub: 0.8,
							},
							opacity: 1,
							y: 0,
							scale: 1,
							rotateX: 0,
							ease: "none",
						}
					);

					const image = panel.querySelector("img");
					if (image) {
						gsap.to(image, {
							scrollTrigger: {
								trigger: panel,
								start: "top bottom",
								end: "bottom top",
								scrub: true,
							},
							yPercent: index % 2 === 0 ? 2.5 : -2.5,
							ease: "none",
						});
					}
				}
			);

			gsap.utils
				.toArray<HTMLElement>(".aero-interactive-panel")
				.forEach(panel => {
					gsap.from(panel.querySelectorAll(".aero-micro-card"), {
						scrollTrigger: {
							trigger: panel,
							start: "top 72%",
							once: true,
						},
						opacity: 0,
						y: 42,
						scale: 0.96,
						duration: 0.7,
						stagger: 0.1,
						ease: "power3.out",
					});
				});

			gsap.from(".aero-case-closing > *", {
				scrollTrigger: {
					trigger: ".aero-case-closing",
					start: "top 78%",
					once: true,
				},
				opacity: 0,
				y: 48,
				duration: 0.8,
				stagger: 0.1,
				ease: "power3.out",
			});
		}, root);

		return () => context.revert();
	}, []);

	return (
		<div ref={caseRef} className="aero-case">
			<header className="aero-case-header">
				<a href={localizePath("/#work", locale)} className="aero-case-back">
					<span aria-hidden>←</span> {en ? "Back to projects" : "Voltar aos projetos"}
				</a>
				<span className="aero-case-index">{en ? "Case study / 01" : "Estudo de caso / 01"}</span>
			</header>
			<Breadcrumbs items={getBreadcrumbs("/projetos/aero", locale)} className="aero-case-breadcrumbs" />

			<main>
				<section className="aero-case-hero">
					<div className="aero-case-hero-grid">
						<div className="aero-case-hero-copy">
							<div className="aero-reveal-mask">
								<p className="aero-case-eyebrow aero-hero-reveal">
									{en ? "Product design · SaaS · Independent project · 2025" : "Case de Product Design · SaaS · Projeto autoral · 2025"}
								</p>
							</div>
							<h1>
								<span className="aero-reveal-mask">
									<strong className="aero-hero-reveal">Aero</strong>
								</span>
								<span className="aero-reveal-mask">
									<em className="aero-hero-reveal">
										{en ? "Product design for SaaS" : "Product Design para SaaS"}
									</em>
								</span>
							</h1>
							<p className="aero-case-lead">{en ? "Aero is an independent project management product built with React, TypeScript, Tailwind, and Tiptap. I defined the project brief, took the experience through low-, mid-, and high-fidelity exploration in Figma, and implemented the product. This case documents the strategy, UX/UI, keyboard-first architecture, and design system decisions that connect tasks, documentation, and execution. As a solo project without formal research, these are retrospective learnings and do not include usage metrics." : <>
								O Aero é um produto autoral de gestão de projetos, desenvolvido
								com React, TypeScript, Tailwind e Tiptap.
								Eu defini o briefing do projeto, conduzi a exploração no Figma
								em baixa, média e alta fidelidade e implementei o produto. O case detalha
								decisões de estratégia, UX/UI, arquitetura keyboard-first e
								design system que conectam tarefas, documentação e execução.
								Como o projeto é solo e não teve pesquisa formal, os aprendizados
								são retrospectivos e não incluem métricas de uso.
							</>}</p>
						</div>
						<AeroHeroScene />
					</div>

					<dl className="aero-case-facts">
						<div>
							<dt>{en ? "Role" : "Papel"}</dt>
							<dd>{en ? "Strategy · UX/UI · Prototyping · Front end" : "Estratégia · UX/UI · Prototipação · Front-end"}</dd>
						</div>
						<div>
							<dt>{en ? "Duration" : "Duração"}</dt>
							<dd>2–3 meses</dd>
						</div>
						<div>
							<dt>{en ? "Project type" : "Natureza"}</dt>
							<dd>{en ? "Independent project built for personal use" : "Projeto autoral para uso próprio"}</dd>
						</div>
						<div>
							<dt>Stack</dt>
							<dd>React · TypeScript · Tailwind · Tiptap</dd>
						</div>
					</dl>

					<div className="aero-case-actions">
						<a
							href="https://aeroprojectmanager.netlify.app/dashboard"
							target="_blank"
							rel="noopener noreferrer"
							className="aero-case-primary"
						>
							{en ? "Explore the live product" : "Explorar produto ao vivo"} <span aria-hidden>↗</span>
						</a>
						<a href="#aero-summary" className="aero-case-secondary">
							{en ? "Project overview" : "Ver resumo"} <span aria-hidden>↓</span>
						</a>
					</div>
					<div className="aero-case-scroll" aria-hidden="true">
						<span>{en ? "Scroll to explore" : "Role para explorar"}</span>
						<i />
					</div>
				</section>

				<CaseQuickRead
					id="aero-summary"
					locale={locale}
					intro={en ? "An independent, working product I took from a self-defined brief through Figma, implementation, and publication, revisited as a retrospective to make its decisions explicit." : "Um produto autoral e funcional que conduzi de um briefing próprio ao Figma, implementação e publicação — revisitado para tornar explícitas as decisões que orientaram sua criação."}
					items={[
						{
							label: en ? "Challenge" : "Desafio",
							value:
								en ? "Reduce clicks, context switching, and visual overload in everyday project management." : "Reduzir cliques, troca de contexto e excesso visual na gestão cotidiana de projetos.",
						},
						{
							label: en ? "Key decision" : "Decisão central",
							value:
								en ? "Combine a command menu, drawer-based editing, and controlled visual density in a keyboard-first experience." : "Combinar command menu, edição em drawer e densidade visual controlada em uma experiência keyboard-first.",
						},
						{
							label: en ? "Deliverable and evidence" : "Entrega e evidência",
							value:
								en ? "Independent product published with React, TypeScript, Tailwind, and Tiptap. The case documents decisions and learnings, without usage metrics." : "Produto autoral publicado em React, TypeScript, Tailwind e Tiptap. O case registra decisões e aprendizados, sem métricas de uso.",
						},
						{
							label: en ? "Limitations" : "Limite declarado",
							value:
								en ? "A solo, independent project without formal research; hypotheses and learnings were organized retrospectively." : "Projeto solo e autoral, sem pesquisa formal; hipóteses e aprendizados foram organizados retrospectivamente.",
						},
						{
							label: en ? "Figma and implementation" : "Figma e implementação",
							value: en ? "I turned the brief into low-fidelity flows and wireframes, mid-fidelity layouts to refine navigation and interaction, and high-fidelity screens to define the visual system and states. I then implemented the product and published a working version." : "Transformei o briefing em fluxos e wireframes de baixa fidelidade, layouts de média fidelidade para refinar navegação e interação e telas de alta fidelidade para definir o sistema visual e seus estados. Depois implementei e publiquei uma versão funcional do produto.",
						},
						{
							label: en ? "Stack and why" : "Stack e escolhas",
							value: en ? "React organizes the interface into reusable product components; TypeScript makes complex states and data contracts safer; Tailwind keeps responsive styling consistent; Tiptap provides the rich-text editing foundation needed for project documentation." : "React organiza a interface em componentes reutilizáveis; TypeScript torna mais seguros estados e contratos de dados complexos; Tailwind mantém a responsividade consistente; Tiptap oferece a base de edição de texto rico necessária para documentar projetos.",
						},
					]}
				/>

				<section id="case" className="aero-case-intro" aria-labelledby="case-title">
					<p>{en ? "Retrospective product study" : "Estudo retrospectivo de produto"}</p>
					<h2 id="case-title">
						{en ? "Which decisions shaped Aero?" : "Quais decisões orientaram a criação do Aero?"}
					</h2>
					<p>{en ? "This case does not claim formal research that did not take place. It retrospectively organizes the hypotheses, interface decisions, visual system, and learnings that shaped Aero." : <>
						Este case não apresenta uma pesquisa formal que não aconteceu.
						Ele organiza retrospectivamente as hipóteses, decisões de
						interface, sistema visual e aprendizados que orientaram a
						construção do Aero.
					</>}</p>
				</section>

				<section className="aero-case-gallery" aria-label={en ? "Aero case study panels" : "Painéis do case Aero"}>
					{panels.map((panel, index) => {
						const interactiveKind =
							interactivePanels[index as keyof typeof interactivePanels];

						if (index === 6) {
							return <AeroDesignSystemPanel key={panel.src} />;
						}

						if (interactiveKind) {
							return (
								<AeroInteractivePanel
									key={panel.src}
									kind={interactiveKind}
								/>
							);
						}

						return (
							<figure key={panel.src} className="aero-gallery-item">
								<span className="aero-panel-number" aria-hidden="true">
									{String(index + 1).padStart(2, "0")}
								</span>
								<img
									src={panel.src}
									alt={panel.alt}
									width="1400"
									height="940"
									loading={index === 0 ? "eager" : "lazy"}
								/>
							</figure>
						);
					})}
				</section>

				<section className="aero-case-closing">
					<p className="aero-case-eyebrow">{en ? "Next step" : "Próximo passo"}</p>
					<h2>{en ? "How can a complex digital product feel simpler?" : "Como simplificar um produto digital complexo?"}</h2>
					<p>{en ? <>I can help shape the strategy, turn workflows into a clear interface, and support implementation. Explore my work in <a href={localizePath("/servicos/produtos-interfaces", locale)} className="link-underline">product design</a> and <a href={localizePath("/servicos/design-systems", locale)} className="link-underline">design systems</a>.</> : <>
						Posso ajudar a organizar a estratégia, transformar fluxos em uma
						interface clara e acompanhar a implementação. Conheça também meu
						trabalho em <a href={localizePath("/servicos/produtos-interfaces", locale)} className="link-underline">product design</a> e <a href={localizePath("/servicos/design-systems", locale)} className="link-underline">design systems</a>.
						</>}
					</p>
					<div className="aero-case-actions">
						<a
							href={`mailto:${contactEmail}?subject=${encodeURIComponent(en ? "Let’s discuss a digital project" : "Quero conversar sobre um projeto digital")}`}
							className="aero-case-primary"
						>
							{en ? "Discuss a project" : "Conversar sobre um projeto"} <span aria-hidden>→</span>
						</a>
						<a href={localizePath("/#work", locale)} className="aero-case-secondary">
							{en ? "View other projects" : "Ver outros projetos"}
						</a>
					</div>
				</section>
			</main>

			<footer className="aero-case-footer">
				<span>Lucas Coelho · Digital Designer</span>
				<span>{en ? "Case study / 2025" : "Estudo de caso / 2025"}</span>
			</footer>
		</div>
	);
}
