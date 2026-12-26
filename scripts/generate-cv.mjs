// Genera los PDF de la hoja de vida con los mismos datos de la página. Uso: npm run cv
// Imprime una página HTML con el Chrome instalado (o el de CHROME_PATH). Necesita Node 22.18 o superior: lee TypeScript directo.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");

// Los archivos de src/ se importan entre sí con "@/" y sin extensión, como los resuelve Next.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith("@/")) return next(pathToFileURL(join(root, "src", `${specifier.slice(2)}.ts`)).href, context);
    if (/^\.\.?\//.test(specifier) && !/\.\w+$/.test(specifier)) return next(`${specifier}.ts`, context);
    return next(specifier, context);
  },
});

const { getContent } = await import("../src/lib/getContent.ts");
const { formatMonth } = await import("../src/lib/dates.ts");
const { locales } = await import("../src/lib/i18n.ts");
const { CONTACT, PERSON } = await import("../src/constants/profile.ts");

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((path) => path && existsSync(path));
if (!chrome) throw new Error("No se encontró Chrome. Pon su ruta en CHROME_PATH.");

const esc = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const link = (href, label = href.replace(/^(https:\/\/(www\.)?|mailto:)/, "")) => `<a href="${esc(href)}">${esc(label)}</a>`;

// El PDF es una sola página: deja por fuera el curso sin fecha, la nota del periodo y "mi parte" del proyecto, que sí están en la web.
function render(lang) {
  const content = getContent(lang);
  const text = content.resumeSection;
  const labels = content.projectsSection.caseStudy;

  const contact = [
    esc(content.profile.location),
    ...(CONTACT.email ? [link(`mailto:${CONTACT.email}`)] : []),
    link(CONTACT.linkedin),
    link(CONTACT.github),
  ].join(" · ");

  const experience = content.experience.map((item) => {
    const end = item.end ? formatMonth(item.end, lang) : text.present;
    const points = item.achievements ?? [item.summary];
    return `<article>
      <h3>${esc(item.role)}</h3>
      <p class="meta">${esc(item.company)} · ${formatMonth(item.start, lang)} – ${esc(end)}</p>
      ${points.length > 1 ? `<ul>${points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>` : `<p>${esc(points[0])}</p>`}
      <p class="meta">${esc(text.stack)}: ${esc(item.stack.join(", "))}</p>
    </article>`;
  });

  const projects = content.projects.map(
    (project) => `<article>
      <h3>${esc(project.title)}</h3>
      <p>${esc(project.summary)}</p>
      <p>${esc(labels.problem)}: ${esc(project.mainPlay.problem)} ${esc(labels.result)}: ${esc(project.mainPlay.result)}</p>
      <p class="meta">${esc(text.stack)}: ${esc(project.mainStack.join(", "))} · ${esc(content.projectsSection.code)}: ${project.repos
        .map((repo) => link(repo.href, repo.label))
        .join(", ")}</p>
    </article>`,
  );

  const skills = content.skills.map((group) => `<p><strong>${esc(group.area)}:</strong> ${esc(group.items.join(", "))}</p>`);

  const education = content.education.filter((item) => item.period).map((item) => {
    const place = [item.institution, item.period].filter(Boolean).join(", ");
    return `<p><strong>${esc(item.title)}</strong>${place ? ` · ${esc(place)}` : ""}${item.note ? `. ${esc(item.note)}` : ""}</p>`;
  });

  const languages = content.languages.map((item) => `${esc(item.name)}: ${esc(item.level)}`).join(" · ");

  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${esc(`${PERSON.fullName} · ${text.title}`)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;600&display=block">
<style>
  @page { size: A4; margin: 11mm 17mm; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font: 400 9.6pt/1.36 "Host Grotesk", Arial, sans-serif; color: #121824; font-variant-ligatures: none; }
  h1 { font-size: 23pt; line-height: 1.1; font-weight: 600; letter-spacing: -0.02em; }
  h2 { margin: 10pt 0 4pt; padding-bottom: 2pt; border-bottom: 0.6pt solid #a9b5c5; font-size: 12pt; line-height: 1.2; font-weight: 600; color: #1b48b8; }
  h3 { font-size: 10.4pt; line-height: 1.3; font-weight: 600; }
  article + article { margin-top: 7pt; }
  strong { font-weight: 600; }
  a { color: #1b48b8; text-decoration: none; }
  .role { margin-top: 2pt; font-size: 12pt; font-weight: 600; }
  .meta { color: #4a5568; }
  ul { padding-left: 11pt; }
  .list p + p { margin-top: 2pt; }
</style>
</head>
<body>
  <h1>${esc(PERSON.fullName)}</h1>
  <p class="role">${esc(content.profile.role)}</p>
  <p class="meta">${contact}</p>
  <p style="margin-top: 8pt">${esc(content.summary)}</p>
  <h2>${esc(text.experience)}</h2>
  ${experience.join("\n")}
  <h2>${esc(content.projectsSection.title)}</h2>
  ${projects.join("\n")}
  <h2>${esc(text.skills)}</h2>
  <div class="list">${skills.join("\n")}</div>
  <h2>${esc(text.education)}</h2>
  <div class="list">${education.join("\n")}</div>
  <h2>${esc(text.languages)}</h2>
  <p>${languages}</p>
</body>
</html>`;
}

const work = mkdtempSync(join(tmpdir(), "cv-"));
try {
  for (const lang of locales) {
    const html = join(work, `${lang}.html`);
    const output = join(root, "public", "cv", `cristian-diaz-${lang}.pdf`);
    writeFileSync(html, render(lang));
    execFileSync(
      chrome,
      [
        "--headless=new",
        `--user-data-dir=${join(work, "chrome")}`,
        "--no-pdf-header-footer",
        "--virtual-time-budget=10000",
        `--print-to-pdf=${output}`,
        pathToFileURL(html).href,
      ],
      { stdio: "ignore", timeout: 45_000 },
    );
    const pages = readFileSync(output, "latin1").match(/\/Type\s*\/Page\b(?!s)/g)?.length ?? 0;
    if (pages !== 1) throw new Error(`El PDF "${lang}" tiene ${pages} páginas y debe tener una.`);
    console.log(`✓ public/cv/cristian-diaz-${lang}.pdf`);
  }
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
}
