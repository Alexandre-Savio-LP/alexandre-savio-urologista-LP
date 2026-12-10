import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE_URL = 'https://alexandresaviourologista.vercel.app';
const distDir = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const templatePath = path.join(distDir, 'index.html');
const serverEntryPath = path.join(ssrDir, 'entry-server.js');
const aeoPages = JSON.parse(
  fs.readFileSync(path.resolve('src/data/aeoPages.json'), 'utf-8')
);

const staticRoutes = [
  {
    path: '/',
    output: path.join(distDir, 'index.html'),
    title: 'Dr. Alexandre Sávio | Urologista em Goiânia (CRM-GO 5778 | RQE 1650)',
    description:
      'Urologista em Goiânia há +30 anos (CRM-GO 5778 | RQE 1650). Atendimento particular e convênios (Unimed, Geap, Caixa, AFFEGO e Itaú). Próstata e cirurgias.',
    canonical: `${SITE_URL}/`,
    keepHomeFaqSchema: true,
    customJsonLd: null,
  },
  ...aeoPages.map((page) => ({
    path: page.path,
    output: path.join(distDir, page.slug, 'index.html'),
    title: page.title,
    description: page.description,
    canonical: `${SITE_URL}${page.path}`,
    keepHomeFaqSchema: false,
    customJsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Início',
              item: `${SITE_URL}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: page.shortTitle,
              item: `${SITE_URL}${page.path}`,
            },
          ],
        },
        {
          '@type': 'MedicalWebPage',
          '@id': `${SITE_URL}${page.path}#webpage`,
          url: `${SITE_URL}${page.path}`,
          name: page.title,
          description: page.description,
          inLanguage: 'pt-BR',
          about: {
            '@type': 'MedicalSpecialty',
            name: 'Urology',
          },
          author: {
            '@id': `${SITE_URL}/#physician`,
          },
          reviewedBy: {
            '@id': `${SITE_URL}/#physician`,
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    },
  })),
  {
    path: '/privacidade',
    output: path.join(distDir, 'privacidade', 'index.html'),
    title: 'Política de Privacidade (LGPD) | Dr. Alexandre Sávio — Urologista em Goiânia',
    description:
      'Política de Privacidade e Proteção de Dados (LGPD) do consultório do Dr. Alexandre Sávio, Médico Urologista em Goiânia (CRM-GO 5778).',
    canonical: `${SITE_URL}/privacidade`,
    keepHomeFaqSchema: false,
    customJsonLd: null,
  },
  {
    path: '/termos',
    output: path.join(distDir, 'termos', 'index.html'),
    title: 'Termos de Atendimento | Dr. Alexandre Sávio — Urologista em Goiânia',
    description:
      'Termos de Atendimento do Dr. Alexandre Sávio, Médico Urologista em Goiânia (CRM-GO 5778). Regras de consultas particulares, planos de saúde, reembolso e agendamentos.',
    canonical: `${SITE_URL}/termos`,
    keepHomeFaqSchema: false,
    customJsonLd: null,
  },
];

function applyRouteMeta(html, route) {
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${route.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="description" content="${route.description}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
      `<link rel="canonical" href="${route.canonical}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:url" content="${route.canonical}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:title" content="${route.title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/i,
      `<meta property="og:description" content="${route.description}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:title" content="${route.title}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/i,
      `<meta name="twitter:description" content="${route.description}" />`
    );

  // Substitui ou remove o FAQPage JSON-LD da Home nas subpáginas
  if (!route.keepHomeFaqSchema) {
    const replacementSchema = route.customJsonLd
      ? `<!-- JSON-LD Schema específico da página (BreadcrumbList + MedicalWebPage + FAQPage) -->\n    <script type="application/ld+json">\n${JSON.stringify(route.customJsonLd, null, 2)}\n    </script>`
      : '';
    out = out.replace(
      /<!-- JSON-LD Schema: FAQPage[\s\S]*?<\/script>/i,
      replacementSchema
    );
  }

  return out;
}

function inlineStylesheets(html) {
  return html.replace(
    /<link\s+rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/gi,
    (match, href) => {
      const cssPath = path.join(distDir, href.replace(/^\//, ''));
      if (!fs.existsSync(cssPath)) return match;
      const css = fs.readFileSync(cssPath, 'utf-8');
      return `<style>${css}</style>`;
    }
  );
}

async function run() {
  const rawTemplate = fs.readFileSync(templatePath, 'utf-8');
  const template = inlineStylesheets(rawTemplate);
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  for (const route of staticRoutes) {
    const appHtml = render(route.path);
    const withMeta = applyRouteMeta(template, route);
    const finalHtml = withMeta.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );

    fs.mkdirSync(path.dirname(route.output), { recursive: true });
    fs.writeFileSync(route.output, finalHtml, 'utf-8');

    const h1Count = (finalHtml.match(/<h1\b/gi) || []).length;
    console.log(`[prerender] ${route.path} -> ${path.relative(process.cwd(), route.output)} (h1: ${h1Count})`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
