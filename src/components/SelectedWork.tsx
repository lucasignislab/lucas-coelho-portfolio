import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { projects } from "@/data/projects";
import { useLocale, useTranslations } from "@/i18n/useTranslations";
import { localizePath } from "@/i18n/locale";

export function SelectedWork() {
	const t = useTranslations();
	const locale = useLocale();
	const projectCopy: Record<string, { type: string; subtitle: string; description: string }> = {
		aero: { type: t.projectAeroType, subtitle: "Branding — UI — Art Direction", description: t.projectAeroDescription },
		fitsyou: { type: t.projectFitsType, subtitle: t.projectFitsSubtitle, description: t.projectFitsDescription },
		pogne: { type: t.projectPogneType, subtitle: t.projectPogneSubtitle, description: t.projectPogneDescription },
		"sacred-modernism": { type: t.projectSacredType, subtitle: t.projectSacredSubtitle, description: t.projectSacredDescription },
	};
	const sectionRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		if (!sectionRef.current) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const context = gsap.context(() => {
			gsap.from(".work-heading > *", {
				opacity: 0,
				y: 45,
				duration: 0.9,
				stagger: 0.12,
				ease: "power3.out",
				scrollTrigger: {
					trigger: ".work-heading",
					start: "top 82%",
					once: true,
				},
			});

			gsap.utils.toArray<HTMLElement>(".project-card").forEach((card, index) => {
				const image = card.querySelector("img");
				const direction = index % 2 === 0 ? -45 : 45;

				gsap.fromTo(
					card,
					{ y: 90, x: direction, opacity: 0 },
					{
						y: 0,
						x: 0,
						opacity: 1,
						duration: 1.05,
						ease: "power3.out",
						scrollTrigger: {
							trigger: card,
							start: "top 86%",
							once: true,
						},
					}
				);

				if (image) {
					gsap.fromTo(
						image,
						{ scale: 1.13 },
						{
							scale: 1,
							duration: 1.4,
							ease: "power3.out",
							scrollTrigger: {
								trigger: card,
								start: "top 86%",
								once: true,
							},
						}
					);
				}
			});
		}, sectionRef);

		return () => context.revert();
	}, []);

	return (
		<section ref={sectionRef} id="work" className="section work-section">
			<div className="work-heading">
				<div>
					<p className="work-kicker">
						<span>{t.selectedWorkKicker}</span>
						<span>{String(projects.length).padStart(2, "0")} {t.projectCount}</span>
					</p>
					<h2>
						<span>{t.workHeadingLineOne}</span>
						<strong>{t.workHeadingLineTwo}</strong>
					</h2>
				</div>
				<p className="work-intro">
					{t.workDescription}
				</p>
			</div>

			<div className="projects-editorial">
				{projects.map((p, i) => {
					const copy = projectCopy[p.id];
					const href = p.caseUrl ? localizePath(p.caseUrl, locale) : p.url;
					const isInternal = Boolean(p.caseUrl);
					const responsiveImage = p.id !== "aero";
					const imageBase = p.image.replace(/\.webp$/, "");
					const imageSrcSet = responsiveImage
						? [480, 900, 1440, 1920]
							.map((width) => `${imageBase}-${width}.webp ${width}w`)
							.join(", ")
						: undefined;
					const imageSizes = [
						"(max-width: 599px) calc(100vw - 3rem)",
						"(max-width: 899px) calc(100vw - 6rem)",
						p.id === "fitsyou" ? "57vw" : p.id === "pogne" ? "53vw" : p.id === "sacred-modernism" ? "70vw" : "78vw",
					].join(", ");

					return (
						<article
							key={p.id}
							className={`project-card project-card-${i + 1} group`}
						>
							<a
								href={href}
								target={isInternal ? undefined : "_blank"}
								rel={isInternal ? undefined : "noopener noreferrer"}
								data-cursor-hover
								aria-label={`${isInternal ? t.caseRead : t.projectVisit} ${p.name}${
									isInternal ? "" : ` ${t.visitNewTab}`
								}`}
								className="project-link"
							>
								<div
									className={`project-media ${
										p.id === "aero"
											? "project-media-landscape"
											: "project-media-wide"
									}`}
								>
									<img
										src={responsiveImage ? `${imageBase}-900.webp` : p.image}
										srcSet={imageSrcSet}
										sizes={imageSizes}
										alt={p.name}
										width="1024"
										height="576"
										className="project-image"
										loading="lazy"
										decoding="async"
									/>
									<span className="project-shade" aria-hidden="true" />
									<span className="project-index" aria-hidden="true">
										/{String(i + 1).padStart(2, "0")}
									</span>
									<span className="project-open" aria-hidden="true">
										{isInternal ? "→" : "↗"}
									</span>
								</div>

								<div className="project-info">
									<div className="project-meta">
										<span>{p.year}</span>
										<span>{copy?.type ?? p.type}</span>
									</div>

									<div className="project-title-row">
										<h3>{p.name}</h3>
										<span>{copy?.subtitle ?? p.subtitle}</span>
									</div>

									<p className="project-description">
									{copy?.description ?? p.description}
									</p>

									<span className="project-action">
										{isInternal ? t.caseReadFull : t.projectVisit}
										<i aria-hidden />
									</span>
								</div>
							</a>
						</article>
					);
				})}
			</div>
		</section>
	);
}
