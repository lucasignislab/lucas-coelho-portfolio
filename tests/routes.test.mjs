import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const readProjectFile = path => readFile(new URL(`../${path}`, import.meta.url), "utf8");

const [appSource, projectsSource, seoSource, servicesSource, netlifyConfig, sitemap] =
	await Promise.all([
		readProjectFile("src/App.tsx"),
		readProjectFile("src/data/projects.ts"),
		readProjectFile("src/data/seo.ts"),
		readProjectFile("src/data/services.ts"),
		readProjectFile("netlify.toml"),
		readProjectFile("public/sitemap.xml"),
	]);

const matches = (source, pattern) => [...source.matchAll(pattern)].map(match => match[1]);

test("every selected project links to a routed, prerendered case page", () => {
	const caseUrls = matches(projectsSource, /caseUrl:\s*"([^"]+)"/g);
	assert.equal(caseUrls.length, 4);

	for (const caseUrl of caseUrls) {
		assert.ok(
			appSource.includes(`pathname === "${caseUrl}"`),
			`App.tsx should route ${caseUrl}`,
		);
		assert.ok(seoSource.includes(`"${caseUrl}": {`), `${caseUrl} should be prerendered`);
		assert.ok(
			sitemap.includes(`https://lucascoelhoux.site${caseUrl}/`),
			`sitemap should list ${caseUrl}/`,
		);
	}
});

test("every service page is prerendered and listed in the sitemap", () => {
	const servicePaths = matches(servicesSource, /path:\s*"(\/servicos\/[^"]+)"/g);
	assert.equal(servicePaths.length, 4);

	for (const servicePath of servicePaths) {
		assert.ok(
			seoSource.includes("...serviceSeoPages"),
			"service pages should be included in the prerender list",
		);
		assert.ok(
			sitemap.includes(`https://lucascoelhoux.site${servicePath}/`),
			`sitemap should list ${servicePath}/`,
		);
	}
});

test("legacy case and service slugs redirect to their canonical routes", () => {
	const redirects = [
		["/projetos/aero-design-system", "/projetos/aero/"],
		["/projetos/fits-you-studio", "/projetos/fits-you/"],
		["/servicos/landing-pages-campinas", "/servicos/sites-landing-pages/"],
		["/en/projetos/aero-design-system", "/en/projetos/aero/"],
		["/en/projetos/fits-you-studio", "/en/projetos/fits-you/"],
		["/en/servicos/landing-pages-campinas", "/en/servicos/sites-landing-pages/"],
	];

	for (const [from, to] of redirects) {
		assert.ok(netlifyConfig.includes(`from = "${from}"`), `missing redirect from ${from}`);
		assert.ok(netlifyConfig.includes(`to = "${to}"`), `missing redirect to ${to}`);
	}
});
