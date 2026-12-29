import { useEffect, useState } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Moon, Play, Sun, X } from "lucide-react";
import {
	colorFamilies,
	contrastCols,
	contrastRatio,
	contrastRows,
	durationTokens,
	easingTokens,
	radiusTokens,
	rateContrast,
	semanticTokens,
	shadowTokens,
	spaceTokens,
	typographyCompositions,
	zIndexTokens,
	type DsTheme,
} from "@/data/sacredModernism";
import { useLocale } from "@/i18n/useTranslations";

type ExplorerTab = "colors" | "tokens" | "typography" | "motion" | "components";

export function SacredModernismExplorer() {
	const en = useLocale() === "en";
	const [theme, setTheme] = useState<DsTheme>("light");
	const [activeTab, setActiveTab] = useState<ExplorerTab>("colors");
	const [copiedId, setCopiedId] = useState<string | null>(null);
	const [copyMode, setCopyMode] = useState<"hex" | "var">("hex");
	const [specimenText, setSpecimenText] = useState(
		en ? "Silent gravity on warm paper" : "Gravidade silenciosa sobre papel quente"
	);
	const [activeDuration, setActiveDuration] = useState(durationTokens[2]);
	const [activeEasing, setActiveEasing] = useState(easingTokens[0]);
	const [motionTick, setMotionTick] = useState(0);

	// Component playground states
	const [btnLoading, setBtnLoading] = useState(false);
	const [btnDisabled, setBtnDisabled] = useState(false);
	const [activePill, setActivePill] = useState(0);
	const [demoTab, setDemoTab] = useState(0);
	const [inputValue, setInputValue] = useState("");
	const [modalOpen, setModalOpen] = useState(false);

	useEffect(() => {
		if (!modalOpen) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setModalOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [modalOpen]);

	const copyValue = (text: string, id: string) => {
		if (typeof navigator !== "undefined" && navigator.clipboard) {
			navigator.clipboard.writeText(text).catch(() => {});
		}
		setCopiedId(id);
		window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1400);
	};

	const tabs: { id: ExplorerTab; label: string }[] = [
		{ id: "colors", label: en ? "Colors & Contrast" : "Cores & Contraste" },
		{ id: "tokens", label: en ? "Semantic Tokens" : "Tokens Semânticos" },
		{ id: "typography", label: en ? "Typography & Scale" : "Tipografia & Escala" },
		{ id: "motion", label: en ? "Motion & Shape" : "Motion & Shape" },
		{ id: "components", label: en ? "Live Components" : "Componentes Vivos" },
	];

	const pillOptions = en
		? ["All", "Foundations", "Semantic", "Accessibility"]
		: ["Todos", "Fundações", "Semânticos", "Acessibilidade"];

	const demoTabItems = en
		? [
				{
					title: "Architecture",
					body: "Two-tier token contract: OKLCH primitive ramps map to semantic roles, so theme switches happen without touching component code.",
				},
				{
					title: "The Rare Gold Rule",
					body: "Ancestral Gold (#C9A227) is reserved for focus rings, hover borders, and ritual highlights. Keeping it off large fills preserves hierarchy.",
				},
				{
					title: "Accessibility",
					body: "Every text-on-surface pairing in Light and Dark themes is validated against WCAG AA/AAA before reaching component tokens.",
				},
			]
		: [
				{
					title: "Arquitetura",
					body: "Contrato de tokens em duas camadas: rampas primitivas em OKLCH alimentam papéis semânticos, permitindo trocar o tema sem tocar nos componentes.",
				},
				{
					title: "The Rare Gold Rule",
					body: "Dourado Ancestral (#C9A227) fica restrito a anéis de foco, bordas em hover e realces rituais. Mantê-lo fora de grandes áreas preserva a hierarquia.",
				},
				{
					title: "Acessibilidade",
					body: "Cada par de texto sobre superfície nos modos claro e noturno é validado em contraste WCAG AA/AAA antes de virar token de componente.",
				},
			];

	const isDark = theme === "dark";

	return (
		<div
			className={`ds-explorer ${isDark ? "ds-explorer--dark" : "ds-explorer--light"}`}
			data-theme={theme}
		>
			<div className="ds-explorer-bar">
				<div className="ds-explorer-brand">
					<span className="ds-explorer-dot" aria-hidden="true" />
					<strong>Sacred Modernism</strong>
					<span>v1.0 · {en ? "Interactive Spec" : "Especificação Interativa"}</span>
				</div>

				<nav className="ds-explorer-nav" aria-label={en ? "Design System sections" : "Seções do Design System"}>
					{tabs.map((tab) => (
						<button
							key={tab.id}
							type="button"
							onClick={() => setActiveTab(tab.id)}
							className={`ds-explorer-tab ${activeTab === tab.id ? "is-active" : ""}`}
						>
							{tab.label}
						</button>
					))}
				</nav>

				<button
					type="button"
					onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
					className="ds-theme-toggle"
					aria-label={en ? "Toggle Light or Dark theme" : "Alternar tema claro ou noturno"}
				>
					{isDark ? <Sun size={14} /> : <Moon size={14} />}
					<span>{isDark ? (en ? "Parchment (Light)" : "Parchment (Claro)") : (en ? "Nocturnal (Dark)" : "Noturno (Escuro)")}</span>
				</button>
			</div>

			<div className="ds-explorer-body">
				{activeTab === "colors" && (
					<div className="ds-panel">
						<div className="ds-panel-head">
							<div>
								<h3>{en ? "8 Color Families · 050–950 OKLCH Ramps" : "8 Famílias de Cor · Rampas OKLCH 050–950"}</h3>
								<p>
									{en
										? "4 approved brand families and 4 functional families. Click any swatch to copy its value."
										: "4 famílias aprovadas da marca e 4 famílias funcionais. Clique em qualquer amostra para copiar."}
								</p>
							</div>
							<div className="ds-segmented" role="group" aria-label={en ? "Copy format" : "Formato de cópia"}>
								<button
									type="button"
									className={copyMode === "hex" ? "is-active" : ""}
									onClick={() => setCopyMode("hex")}
								>
									HEX
								</button>
								<button
									type="button"
									className={copyMode === "var" ? "is-active" : ""}
									onClick={() => setCopyMode("var")}
								>
									CSS var
								</button>
							</div>
						</div>

						<div className="ds-families-grid">
							{colorFamilies.map((family) => (
								<div key={family.key} className="ds-family-card">
									<div className="ds-family-meta">
										<div>
											<strong>{family.name}</strong>
											<span>{en ? family.roleEn : family.role}</span>
										</div>
										<span className={`ds-status ds-status--${family.status}`}>
											{family.status === "approved"
												? en ? "Approved" : "Aprovada"
												: en ? "Functional" : "Funcional"}
										</span>
									</div>
									<p className="ds-family-desc">{en ? family.descEn : family.desc}</p>
									<div className="ds-ramp">
										{family.shades.map((shade) => {
											const valueToCopy = copyMode === "hex" ? shade.hex : `var(${shade.cssVar})`;
											const id = `${family.key}-${shade.grade}`;
											const lightText = contrastRatio(shade.hex, "#FAF5EC") >= 4.5;
											return (
												<button
													key={shade.grade}
													type="button"
													onClick={() => copyValue(valueToCopy, id)}
													className={`ds-swatch ${shade.isAnchor ? "is-anchor" : ""}`}
													style={{
														backgroundColor: shade.hex,
														color: lightText ? "#FAF5EC" : "#0D0B08",
													}}
													title={`${shade.cssVar}: ${shade.hex} (${shade.oklch})`}
												>
													<span className="ds-swatch-grade">{shade.grade}</span>
													<span className="ds-swatch-val">
														{copiedId === id ? <Check size={12} /> : shade.hex}
													</span>
												</button>
											);
										})}
									</div>
								</div>
							))}
						</div>

						<div className="ds-contrast-block">
							<div className="ds-panel-head">
								<div>
									<h3>{en ? "Live WCAG Contrast Matrix" : "Matriz de Contraste WCAG ao Vivo"}</h3>
									<p>
										{en
											? "Ratios calculated directly from the semantic tokens for text and background surfaces."
											: "Razões calculadas diretamente sobre os tokens semânticos de texto e superfície."}
									</p>
								</div>
							</div>
							<div className="ds-table-wrap">
								<table className="ds-contrast-table">
									<thead>
										<tr>
											<th>{en ? "Text \\ Surface" : "Texto \\ Superfície"}</th>
											{contrastCols.map((col) => (
												<th key={col.role}>
													<span className="ds-chip-dot" style={{ backgroundColor: col.hex }} />
													<span>{col.label}</span>
												</th>
											))}
										</tr>
									</thead>
									<tbody>
										{contrastRows.map((row) => (
											<tr key={row.role}>
												<th>
													<span className="ds-chip-dot" style={{ backgroundColor: row.hex }} />
													<span>{row.role}</span>
												</th>
												{contrastCols.map((col) => {
													const ratio = contrastRatio(row.hex, col.hex);
													const rating = rateContrast(ratio);
													return (
														<td key={col.role}>
															<span className={`ds-wcag ds-wcag--${rating.toLowerCase().replace(" ", "-")}`}>
																{ratio.toFixed(1)}:1 · {rating}
															</span>
														</td>
													);
												})}
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</div>
					</div>
				)}

				{activeTab === "tokens" && (
					<div className="ds-panel">
						<div className="ds-panel-head">
							<div>
								<h3>
									{en
										? `Semantic Token Contract (${isDark ? "Nocturnal Dark" : "Parchment Light"})`
										: `Contrato de Tokens Semânticos (${isDark ? "Noturno Escuro" : "Parchment Claro"})`}
								</h3>
								<p>
									{en
										? "Toggle the theme above to watch every semantic role resolve to a different foundation token."
										: "Alterne o tema no topo para ver cada papel semântico apontar para um token primitivo diferente."}
								</p>
							</div>
						</div>

						<div className="ds-semantic-grid">
							{semanticTokens[theme].map((item) => {
								const id = `sem-${theme}-${item.path}`;
								return (
									<button
										key={item.path}
										type="button"
										onClick={() => copyValue(item.path, id)}
										className="ds-semantic-row"
									>
										<span className="ds-semantic-swatch" style={{ backgroundColor: item.hex }} />
										<div className="ds-semantic-info">
											<code>{item.path}</code>
											<span>{en ? item.descEn : item.desc}</span>
										</div>
										<div className="ds-semantic-ref">
											<code>{item.foundationRef}</code>
											<span>{copiedId === id ? (en ? "Copied" : "Copiado") : item.hex}</span>
										</div>
									</button>
								);
							})}
						</div>
					</div>
				)}

				{activeTab === "typography" && (
					<div className="ds-panel">
						<div className="ds-panel-head">
							<div>
								<h3>{en ? "Editorial Typography & Modular Scale" : "Tipografia Editorial & Escala Modular"}</h3>
								<p>
									{en
										? "Cormorant Garamond commands display and headings; Inter handles reading and interface labels."
										: "Cormorant Garamond conduz títulos e aberturas; Inter sustenta leitura e rótulos de interface."}
								</p>
							</div>
							<input
								type="text"
								value={specimenText}
								onChange={(e) => setSpecimenText(e.target.value)}
								aria-label={en ? "Live typography specimen text" : "Texto de teste tipográfico"}
								className="ds-specimen-input"
								placeholder={en ? "Type to preview..." : "Digite para testar..."}
							/>
						</div>

						<div className="ds-type-list">
							{typographyCompositions.map((comp) => (
								<div key={comp.name} className="ds-type-row">
									<div className="ds-type-meta">
										<code>{comp.name}</code>
										<span>
											{comp.font} · {comp.sizePx}px · w{comp.weight} · lh {comp.lineHeight}
										</span>
									</div>
									<p
										className="ds-type-sample"
										style={{
											fontFamily: comp.family,
											fontSize: `clamp(1rem, ${Math.max(1.1, comp.sizePx / 18)}vw, ${comp.sizePx}px)`,
											fontWeight: comp.weight,
											letterSpacing: comp.tracking,
											lineHeight: comp.lineHeight,
										}}
									>
										{specimenText || "Sacred Modernism"}
									</p>
								</div>
							))}
						</div>

						<div className="ds-space-block">
							<h4>{en ? "Spacing Scale (050–1600)" : "Escala de Espaçamento (050–1600)"}</h4>
							<div className="ds-space-list">
								{spaceTokens.map((sp) => (
									<div key={sp.name} className="ds-space-row">
										<code>space.{sp.name}</code>
										<span>{sp.px}px</span>
										<div className="ds-space-track">
											<div className="ds-space-bar" style={{ width: `${Math.min(sp.px * 2.2, 100)}%` }} />
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				)}

				{activeTab === "motion" && (
					<div className="ds-panel">
						<div className="ds-panel-head">
							<div>
								<h3>{en ? "Motion Tokens & Easing Curves" : "Tokens de Motion & Curvas"}</h3>
								<p>
									{en
										? "Select a duration and easing curve, then trigger the motion bar to inspect the cadence."
										: "Escolha uma duração e uma curva, depois dispare a barra para inspecionar a cadência."}
								</p>
							</div>
							<button
								type="button"
								className="ds-btn ds-btn--primary"
								onClick={() => setMotionTick((n) => n + 1)}
							>
								<Play size={14} />
								<span>{en ? "Trigger Motion" : "Executar Motion"}</span>
							</button>
						</div>

						<div className="ds-motion-controls">
							<div className="ds-chip-group">
								{durationTokens.map((d) => (
									<button
										key={d.name}
										type="button"
										onClick={() => {
											setActiveDuration(d);
											setMotionTick((n) => n + 1);
										}}
										className={`ds-pill ${activeDuration.name === d.name ? "is-active" : ""}`}
									>
										{d.name} ({d.ms}ms)
									</button>
								))}
							</div>
							<div className="ds-chip-group">
								{easingTokens.map((e) => (
									<button
										key={e.name}
										type="button"
										onClick={() => {
											setActiveEasing(e);
											setMotionTick((n) => n + 1);
										}}
										className={`ds-pill ${activeEasing.name === e.name ? "is-active" : ""}`}
									>
										{e.name}
									</button>
								))}
							</div>
						</div>

						<div className="ds-motion-stage">
							<div className="ds-motion-readout">
								<code>{`transition: transform ${activeDuration.ms}ms ${activeEasing.value};`}</code>
								<span>{en ? activeDuration.noteEn : activeDuration.note}</span>
							</div>
							<div className="ds-motion-track">
								<div
									key={motionTick}
									className="ds-motion-runner"
									style={{
										animationDuration: `${Math.max(activeDuration.ms, 150)}ms`,
										animationTimingFunction: activeEasing.value,
									}}
								/>
							</div>
						</div>

						<div className="ds-shape-grid">
							<div>
								<h4>{en ? "Border Radius" : "Raios de Borda"}</h4>
								<div className="ds-radius-list">
									{radiusTokens.map((r) => (
										<div key={r.name} className="ds-radius-item">
											<span className="ds-radius-box" style={{ borderRadius: r.value }} />
											<div>
												<code>radius.{r.name}</code>
												<span>{r.value}</span>
											</div>
										</div>
									))}
								</div>
							</div>

							<div>
								<h4>{en ? "Elevation & Focus Ring" : "Elevação & Anel de Foco"}</h4>
								<div className="ds-shadow-list">
									{shadowTokens.map((s) => (
										<div
											key={s.name}
											className="ds-shadow-item"
											style={{ boxShadow: s.css }}
										>
											<code>shadow.{s.name}</code>
											<span>{s.name === "focus" ? "#C9A22766 (3px)" : s.name}</span>
										</div>
									))}
								</div>
							</div>

							<div>
								<h4>{en ? "Z-Index Stack" : "Camadas Z-Index"}</h4>
								<div className="ds-z-list">
									{zIndexTokens.map((z) => (
										<div key={z.name} className="ds-z-item">
											<code>z.{z.name}</code>
											<span>{z.value}</span>
										</div>
									))}
								</div>
							</div>
						</div>
					</div>
				)}

				{activeTab === "components" && (
					<div className="ds-panel">
						<div className="ds-panel-head">
							<div>
								<h3>{en ? "Interactive Component Playground" : "Playground de Componentes Vivos"}</h3>
								<p>
									{en
										? "Real components powered by the Sacred Modernism token contract. Interact with states, focus rings, tabs, and modal."
										: "Componentes reais alimentados pelos tokens do Sacred Modernism. Teste estados, foco dourado, tabs e modal."}
								</p>
							</div>
						</div>

						<div className="ds-playground-grid">
							<div className="ds-pg-block">
								<div className="ds-pg-head">
									<h4>{en ? "Buttons & States" : "Botões & Estados"}</h4>
									<div className="ds-pg-toggles">
										<label>
											<input
												type="checkbox"
												checked={btnLoading}
												onChange={(e) => setBtnLoading(e.target.checked)}
											/>
											<span>Loading</span>
										</label>
										<label>
											<input
												type="checkbox"
												checked={btnDisabled}
												onChange={(e) => setBtnDisabled(e.target.checked)}
											/>
											<span>Disabled</span>
										</label>
									</div>
								</div>
								<div className="ds-pg-row">
									<button type="button" disabled={btnDisabled} className="ds-btn ds-btn--primary">
										{btnLoading ? (en ? "Saving..." : "Salvando...") : (en ? "Primary Action" : "Ação Primária")}
									</button>
									<button type="button" disabled={btnDisabled} className="ds-btn ds-btn--secondary">
										{en ? "Secondary Gold" : "Secundário Ouro"}
									</button>
									<button type="button" disabled={btnDisabled} className="ds-btn ds-btn--tertiary">
										{en ? "Editorial Ghost" : "Fantasma Editorial"}
									</button>
								</div>
								<div className="ds-pg-row">
									{pillOptions.map((pill, idx) => (
										<button
											key={pill}
											type="button"
											onClick={() => setActivePill(idx)}
											className={`ds-pill ${activePill === idx ? "is-active" : ""}`}
										>
											{pill}
										</button>
									))}
								</div>
							</div>

							<div className="ds-pg-block">
								<h4>{en ? "Inputs & Validation States" : "Inputs & Estados de Validação"}</h4>
								<div className="ds-input-grid">
									<label className="ds-field">
										<span>{en ? "Interactive field (focus for Gold ring)" : "Campo interativo (foque para anel dourado)"}</span>
										<input
											type="text"
											value={inputValue}
											onChange={(e) => setInputValue(e.target.value)}
											placeholder={en ? "Type a token name..." : "Digite o nome de um token..."}
											className="ds-input"
										/>
									</label>
									<label className="ds-field">
										<span>{en ? "Error state (Ember 600)" : "Estado de erro (Ember 600)"}</span>
										<div className="ds-input-wrap">
											<input
												type="email"
												defaultValue="contato@exemplo"
												aria-invalid="true"
												className="ds-input is-error"
											/>
											<AlertCircle size={15} className="ds-input-icon is-error" />
										</div>
										<small className="ds-error-msg">
											{en ? "Enter a valid email address." : "Informe um e-mail válido."}
										</small>
									</label>
									<label className="ds-field">
										<span>{en ? "Disabled state" : "Estado desabilitado"}</span>
										<input
											type="text"
											disabled
											value={en ? "Locked system token" : "Token travado pelo sistema"}
											className="ds-input"
										/>
									</label>
								</div>
							</div>

							<div className="ds-pg-block">
								<h4>{en ? "Tabs & Accessible Modal" : "Tabs & Modal Acessível"}</h4>
								<div className="ds-tabs-bar" role="tablist">
									{demoTabItems.map((tab, idx) => (
										<button
											key={tab.title}
											type="button"
											role="tab"
											aria-selected={demoTab === idx}
											onClick={() => setDemoTab(idx)}
											className={`ds-tab-btn ${demoTab === idx ? "is-active" : ""}`}
										>
											{tab.title}
										</button>
									))}
								</div>
								<p className="ds-tab-panel">{demoTabItems[demoTab].body}</p>
								<div className="ds-pg-row">
									<button
										type="button"
										onClick={() => setModalOpen(true)}
										className="ds-btn ds-btn--secondary"
									>
										{en ? "Open Token Modal" : "Abrir Modal de Token"}
									</button>
								</div>
							</div>

							<div className="ds-pg-block">
								<h4>{en ? "Surfaces: Editorial Card vs. Dark Glass" : "Superfícies: Card Editorial vs. Dark Glass"}</h4>
								<div className="ds-cards-preview">
									<article className="ds-card-event">
										<span className="ds-card-badge">
											<CheckCircle2 size={13} />
											{en ? "Light Surface · 6px" : "Superfície Clara · 6px"}
										</span>
										<h5>{en ? "Calendar & Ritual Schedule" : "Calendário & Programação"}</h5>
										<p>
											{en
												? "Warm paper surface with 1px hairline border and editorial Cormorant Garamond heading."
												: "Superfície em papel quente com borda-fio de 1px e título editorial em Cormorant Garamond."}
										</p>
									</article>

									<article className="ds-card-glass">
										<span className="ds-card-badge is-gold">
											{en ? "Nocturnal Glass · 2px" : "Vidro Noturno · 2px"}
										</span>
										<h5>{en ? "Candlelight Spotlight" : "Destaque à Luz de Vela"}</h5>
										<p>
											{en
												? "rgba(13, 11, 8, 0.48) backdrop over dark ground with subtle Ancestral Gold hairline."
												: "Camada translúcida sobre preto noturno com borda-fio sutil em Dourado Ancestral."}
										</p>
									</article>
								</div>
							</div>
						</div>
					</div>
				)}
			</div>

			{modalOpen && (
				<div
					className="ds-modal-backdrop"
					role="presentation"
					onClick={() => setModalOpen(false)}
				>
					<div
						className="ds-modal"
						role="dialog"
						aria-modal="true"
						aria-labelledby="ds-modal-title"
						onClick={(e) => e.stopPropagation()}
					>
						<div className="ds-modal-head">
							<h4 id="ds-modal-title">
								{en ? "Sacred Modernism · Token Contract" : "Sacred Modernism · Contrato de Tokens"}
							</h4>
							<button
								type="button"
								onClick={() => setModalOpen(false)}
								aria-label={en ? "Close modal" : "Fechar modal"}
								className="ds-modal-close"
							>
								<X size={16} />
							</button>
						</div>
						<p>
							{en
								? "This dialog runs on z-index.modal (70) over z-index.overlay (60), using radius.300 (12px) and the Ancestral Gold focus ring."
								: "Este diálogo opera em z-index.modal (70) sobre z-index.overlay (60), com radius.300 (12px) e anel de foco em Dourado Ancestral."}
						</p>
						<div className="ds-modal-code">
							<code>--color-terracotta-600: #8B3A2A;</code>
							<button
								type="button"
								onClick={() => copyValue("--color-terracotta-600: #8B3A2A;", "modal-token")}
								aria-label={en ? "Copy CSS token" : "Copiar token CSS"}
							>
								{copiedId === "modal-token" ? <Check size={14} /> : <Copy size={14} />}
							</button>
						</div>
						<div className="ds-modal-actions">
							<button type="button" onClick={() => setModalOpen(false)} className="ds-btn ds-btn--primary">
								{en ? "Done" : "Concluir"}
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	);
}
