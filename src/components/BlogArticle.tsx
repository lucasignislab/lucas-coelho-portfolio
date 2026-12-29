import { useEffect, useState, type ReactNode } from "react";
import {
	formatArticleDate,
	getArticle,
	getReadingTime,
	getSortedArticles,
	type ArticleBlock,
	type InlineSegment,
} from "@/data/blog";
import { contactEmail } from "@/data/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getBreadcrumbs } from "@/data/seo";
import { localizePath } from "@/i18n/locale";
import { useLocale } from "@/i18n/useTranslations";
import { englishArticles } from "@/data/blog.en";

function renderInline(content: InlineSegment[], locale: "pt-BR" | "en"): ReactNode {
	return content.map((segment, index) => {
		if (typeof segment === "string") return segment;
		const isExternal = /^https?:\/\//.test(segment.href);
		return (
			<a
				key={index}
				href={isExternal ? segment.href : localizePath(segment.href, locale)}
				className="link-underline"
				{...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
			>
				{segment.text}
			</a>
		);
	});
}

function extractYouTubeId(src: string): string | null {
	const match = src.match(
		/(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/
	);
	return match ? match[1] : null;
}

/**
 * YouTube "lite": no SSR e no primeiro paint renderiza apenas o pôster
 * (hqdefault) com botão de play; o iframe só é injetado após o clique.
 */
function YouTubeEmbed({ src, title, locale }: { src: string; title: string; locale: "pt-BR" | "en" }) {
	const [activated, setActivated] = useState(false);
	const videoId = extractYouTubeId(src);

	if (!videoId) {
		return (
			<p className="blog-video-fallback">
				{locale === "en" ? "Video unavailable right now." : "Vídeo indisponível no momento."}{" "}
				<a href={src} target="_blank" rel="noopener noreferrer" className="link-underline">
					{locale === "en" ? "Watch on YouTube" : "Assistir no YouTube"} ↗
				</a>
			</p>
		);
	}

	if (activated) {
		return (
			<div className="blog-video-frame">
				<iframe
					src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
					title={title}
					loading="lazy"
					allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
					allowFullScreen
				/>
			</div>
		);
	}

	return (
		<button
			type="button"
			className="blog-video-poster"
			onClick={() => setActivated(true)}
			aria-label={`${locale === "en" ? "Play video" : "Reproduzir vídeo"}: ${title}`}
			data-cursor-hover
		>
			<img
				src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
				alt=""
				width="480"
				height="360"
				loading="lazy"
			/>
			<span className="blog-video-play" aria-hidden="true">
				<i>▶</i>
			</span>
		</button>
	);
}

function renderBlock(block: ArticleBlock, index: number, locale: "pt-BR" | "en"): ReactNode {
	switch (block.type) {
		case "heading": {
			const parts = block.text.split("\n");
			const content = parts.flatMap((part, i) =>
				i === 0 ? [part] : [<br key={`br-${index}-${i}`} />, part],
			);
			return block.level === 2 ? (
				<h2 key={index}>{content}</h2>
			) : (
				<h3 key={index}>{content}</h3>
			);
		}
		case "paragraph":
			return <p key={index}>{renderInline(block.content, locale)}</p>;
		case "image":
			return (
				<figure key={index} className="blog-figure">
					<div className="image-reveal">
						<img src={block.src} alt={block.alt} loading="lazy" />
					</div>
					{block.caption && <figcaption>{block.caption}</figcaption>}
				</figure>
			);
		case "video":
			return (
				<figure key={index} className="blog-figure">
					{block.kind === "youtube" ? (
						<YouTubeEmbed src={block.src} title={block.title} locale={locale} />
					) : (
						<div className="blog-video-frame">
							<video controls preload="metadata" playsInline src={block.src} />
						</div>
					)}
					{block.caption && <figcaption>{block.caption}</figcaption>}
				</figure>
			);
		case "quote":
			return (
				<blockquote key={index} className="blog-quote">
					<p>“{block.text}”</p>
					{block.cite && <cite>— {block.cite}</cite>}
				</blockquote>
			);
		case "list":
			return (
				<ul key={index} className="blog-body-list">
					{block.items.map(item => (
						<li key={item}>{item}</li>
					))}
				</ul>
			);
		case "divider":
			return <hr key={index} className="blog-divider" aria-hidden="true" />;
		default:
			return null;
	}
}

export function BlogArticle({ slug }: { slug: string }) {
	const locale = useLocale();
	const en = locale === "en";
	const sourceArticle = getArticle(slug);
	const article = en ? englishArticles[slug] ?? sourceArticle : sourceArticle;
	const sorted = getSortedArticles();

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: "auto" });
	}, [slug]);

	if (!article) {
		return (
			<div className="blog-page">
				<header className="blog-header">
					<a href={localizePath("/", locale)} className="blog-brand" aria-label={en ? "Back to portfolio" : "Voltar ao portfólio"}>
						<img src="/favicon-32.png?v=2" alt="" width="32" height="32" />
						<span>Lucas Coelho</span>
					</a>
					<nav className="blog-nav" aria-label={en ? "Blog navigation" : "Navegação do blog"}>
						<a href={localizePath("/blog/", locale)}>Blog</a>
					</nav>
				</header>
				<Breadcrumbs
					items={getBreadcrumbs(`/blog/${slug}`, locale)}
					className="blog-main blog-breadcrumbs"
				/>
				<main className="blog-main blog-notfound">
								<p className="eyebrow">{en ? "Article not found" : "Artigo não encontrado"}</p>
								<h1>{en ? "This article isn’t available." : "Este texto ainda não existe."}</h1>
					<p>{en ? "The address may have changed, or this article may not have been published. Browse the articles that are available." : "O endereço pode ter mudado ou o artigo nunca foi publicado. Que tal ver o que já está no ar?"}</p>
								<a href={localizePath("/blog/", locale)} className="btn-primary">
									{en ? "Back to the blog" : "Voltar ao blog"}
					</a>
				</main>
			</div>
		);
	}

	const currentIndex = sorted.findIndex(item => item.slug === article.slug);
	const previous = sorted[currentIndex + 1];
	const next = sorted[currentIndex - 1];
	const isFeedbackArticle = article.slug === "feedback-vago-criterio-decisao";
	const isWebsiteServiceArticle = ["como-criar-pagina-de-vendas", "quanto-custa-criar-um-site"].includes(article.slug);
	const isSalesPageArticle = article.slug === "como-criar-pagina-de-vendas";

	return (
		<div className="blog-page">
			<header className="blog-header">
				<a href={localizePath("/", locale)} className="blog-brand" aria-label={en ? "Back to portfolio" : "Voltar ao portfólio"}>
					<img src="/favicon-32.png?v=2" alt="" width="32" height="32" />
					<span>Lucas Coelho</span>
				</a>
				<nav className="blog-nav" aria-label={en ? "Blog navigation" : "Navegação do blog"}>
					<a href={localizePath("/blog", locale)}>← {en ? "Back to the blog" : "Voltar ao blog"}</a>
				</nav>
			</header>
			<Breadcrumbs
					items={getBreadcrumbs(`/blog/${slug}`, locale)}
				className="blog-main blog-breadcrumbs"
			/>

			<main className="blog-main">
				<article className="blog-article">
					<header className="blog-article-hero">
						<p className="eyebrow">{article.tags[0]}</p>
						<h1>{article.title}</h1>
						<p className="blog-article-meta">
							<span>{formatArticleDate(article.date, locale)}</span>
							<span aria-hidden="true"> · </span>
							<span>{getReadingTime(article)} {en ? "min read" : "min de leitura"}</span>
							<span aria-hidden="true"> · </span>
							<span>Lucas Coelho</span>
						</p>
						<ul className="blog-card-tags" aria-label="Tags">
							{article.tags.map(tag => (
								<li key={tag}>{tag}</li>
							))}
						</ul>
					</header>

					<figure className="blog-article-cover">
						<div className="image-reveal">
							<img
								src={article.coverImage}
								alt={article.coverImageAlt}
								width="1024"
								height="576"
							/>
						</div>
					</figure>

					<div className="blog-article-body">
						{article.blocks.map((block, index) => renderBlock(block, index, locale))}
					</div>

					<footer className="blog-article-footer">
						<div className="blog-article-cta">
							<p className="eyebrow">{en ? "Next step" : "Próximo passo"}</p>
							<h2>
								{isWebsiteServiceArticle
									? en
										? isSalesPageArticle ? "Need a sales page designed and built for your offer?" : "Need a website that fits your goals and budget?"
										: isSalesPageArticle ? "Precisa de uma página de vendas criada para a sua oferta?" : "Precisa de um site adequado aos seus objetivos e orçamento?"
									: en ? "Does your project need a clearer design system or decision-making process?" : isFeedbackArticle
									? "Seu produto também acumula decisões difíceis?"
									: "Tem um produto que precisa de um sistema assim?"}
							</h2>
							<p>
								{isWebsiteServiceArticle
									? en
										? "I can take your website or landing page from design through front-end development and launch, with the scope and next steps agreed upfront."
										: "Posso cuidar do design, desenvolvimento front-end e publicação do seu site ou landing page, com escopo e próximos passos definidos desde o início."
									: en ? "I can help turn product needs into clear criteria, reusable interface patterns, and decisions your team can explain." : isFeedbackArticle
									? "Posso ajudar a transformar dúvidas de uso em critérios claros e decisões que a equipe consegue explicar."
									: "Posso ajudar a estruturar princípios, tokens e componentes — e acompanhar a implementação até o produto respirar sozinho."}
							</p>
							<div className="blog-article-cta-actions">
								<a
									href={`mailto:${contactEmail}?subject=${encodeURIComponent(isWebsiteServiceArticle
										? en ? isSalesPageArticle ? "Let's discuss a sales page" : "Let's discuss a website project" : isSalesPageArticle ? "Quero conversar sobre uma página de vendas" : "Quero conversar sobre um site"
										: en ? isFeedbackArticle ? "Let's discuss a design decision" : "Let's discuss a design system" : isFeedbackArticle ? "Quero conversar sobre uma decisão de design" : "Quero conversar sobre um design system")}`}
									className="btn-primary"
								>
									{isWebsiteServiceArticle ? en ? "Discuss your website" : "Conversar sobre meu site" : en ? "Discuss a project" : "Conversar sobre um projeto"} <span aria-hidden="true">→</span>
								</a>
								<a href={localizePath(isWebsiteServiceArticle ? "/servicos/sites-landing-pages/" : "/projetos/aero/", locale)} className="btn-ghost">
									{isWebsiteServiceArticle ? en ? "Explore website services" : "Conhecer o serviço" : en ? "View the Aero case study" : "Ver o case do Aero"}
								</a>
							</div>
						</div>

						<nav className="blog-article-pager" aria-label={en ? "More articles" : "Mais artigos"}>
							{previous ? (
								<a href={localizePath(`/blog/${previous.slug}/`, locale)} className="link-underline">
									← {en ? englishArticles[previous.slug]?.title ?? previous.title : previous.title}
								</a>
							) : (
								<span />
							)}
							{next ? (
								<a href={localizePath(`/blog/${next.slug}/`, locale)} className="link-underline">
									{en ? englishArticles[next.slug]?.title ?? next.title : next.title} →
								</a>
							) : (
								<a href={localizePath("/blog/", locale)} className="link-underline">
									{en ? "Back to the blog" : "Voltar ao blog"} →
								</a>
							)}
						</nav>
					</footer>
				</article>
			</main>

			<footer className="blog-footer">
				<span>Lucas Coelho · Digital Designer</span>
		<a href={localizePath("/blog/", locale)}>← {en ? "Back to the blog" : "Voltar ao blog"}</a>
			</footer>
		</div>
	);
}
