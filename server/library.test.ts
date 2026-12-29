import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  extractFaq,
  isVisible,
  loadArticles,
  parseArticle,
  renderArticle,
  renderIndex,
  renderRobots,
  renderSitemap,
} from "./library";

const sample = `---
title: How <Things> Work
description: A "quoted" description.
district: attention-media
date: 2026-01-05
status: published
product_name: Test Product
product_url: https://example.gumroad.com/l/test
---

## Heading

Body text.
`;

describe("library", () => {
  it("parses frontmatter and renders markdown", () => {
    const a = parseArticle("how-things-work", sample)!;
    expect(a.title).toBe("How <Things> Work");
    expect(a.district).toBe("attention-media");
    expect(a.html).toContain("<h2>Heading</h2>");
    expect(a.productUrl).toBe("https://example.gumroad.com/l/test");
  });

  it("rejects bad slugs and missing fields", () => {
    expect(parseArticle("Bad Slug", sample)).toBeNull();
    expect(parseArticle("ok", "---\ntitle: x\n---\nbody")).toBeNull();
  });

  it("falls back to city-planning for unknown districts", () => {
    const a = parseArticle("x", sample.replace("attention-media", "nowhere"))!;
    expect(a.district).toBe("city-planning");
  });

  it("hides drafts and future-dated articles", () => {
    const a = parseArticle("x", sample)!;
    expect(isVisible(a, "2026-01-05")).toBe(true);
    expect(isVisible(a, "2026-01-04")).toBe(false);
    expect(isVisible({ ...a, status: "draft" }, "2027-01-01")).toBe(false);
  });

  it("loads Plausible on article and index pages", () => {
    const a = parseArticle("x", sample)!;
    for (const html of [renderArticle(a), renderIndex([a])]) {
      expect(html.match(/plausible\.io\/js\/pa-/g)).toHaveLength(1);
      expect(html).toContain("plausible.init()");
    }
  });

  it("offers the free guide at signup, with valid page script", () => {
    const html = renderArticle(parseArticle("x", sample)!);
    expect(html).toContain("Get The 5 Districts Blueprint, free");
    const script = html.match(/<script>\s*(\(function[\s\S]*?)<\/script>/)![1];
    expect(() => new Function(script)).not.toThrow();
    expect(script).toContain("/guides/5-districts-blueprint.pdf");
    expect(existsSync("client/public/guides/5-districts-blueprint.pdf")).toBe(true);
  });

  it("escapes titles in rendered HTML", () => {
    const html = renderArticle(parseArticle("x", sample)!);
    expect(html).toContain("How &lt;Things&gt; Work");
    expect(html).not.toContain("<title>How <Things>");
    expect(html).toContain('"@type":"Article"');
  });

  it("lists articles in the index and sitemap", () => {
    const a = parseArticle("how-things-work", sample)!;
    expect(renderIndex([a])).toContain('href="/library/how-things-work"');
    const map = renderSitemap([a]);
    expect(map).toContain("/library/how-things-work</loc><lastmod>2026-01-05");
    expect(map).toContain("/store</loc>");
    expect(renderRobots()).toMatch(/Sitemap: https:\/\/.+\/sitemap\.xml/);
  });

  it("loads the real content folder, skipping underscore files", () => {
    const articles = loadArticles();
    expect(articles.some(a => a.slug === "owner-or-renter-online-income")).toBe(true);
    expect(articles.some(a => a.slug.startsWith("_"))).toBe(false);
  });
});

describe("enhanceHtml", () => {
  it("gives toc entries plain text, so quotes and apostrophes show correctly", async () => {
    const { enhanceHtml } = await import("./library");
    const { toc } = enhanceHtml("<p>Intro</p><h2>What&#39;s a &quot;digital asset&quot; &amp; why?</h2>");
    expect(toc[0].text).toBe(`What's a "digital asset" & why?`);
  });

  it("numbers h2s, builds a toc, wraps tables and styles flows, tips and notes", async () => {
    const { enhanceHtml } = await import("./library");
    const { html, toc } = enhanceHtml(
      "<p>Intro</p><h2>What changed</h2><p><strong>A → B → C</strong></p><p><strong>Tip:</strong> do it</p>" +
        "<blockquote>\n<p>✍️ <strong>Add</strong> this</p>\n</blockquote><table><tr><td>x</td></tr></table>" +
        "<h2>What changed</h2><hr>\n<p><strong>Sources</strong></p>\n<ul><li>s</li></ul>"
    );
    expect(toc.map(t => t.id)).toEqual(["what-changed", "what-changed-x"]);
    expect(html).toContain('<p class="intro">Intro');
    expect(html).toContain('<span class="num">01</span>');
    expect(html).toContain('<span class="step">B</span>');
    expect(html).toContain('<p class="tip">');
    expect(html).toContain('class="author-note"');
    expect(html).toContain('<div class="table-wrap"><table>');
    expect(html).toContain('<section class="sources"><h4>Sources</h4>');
  });
});

describe("extractFaq", () => {
  const md = `Intro.

## Frequently asked questions

### Is it **really** passive?

No. It needs [small upkeep](/library/x).

### Second question?

Line one.
Line two.

---

**Sources**
`;
  it("reads questions and plain-text answers from the FAQ section", () => {
    expect(extractFaq(md)).toEqual([
      { q: "Is it really passive?", a: "No. It needs small upkeep." },
      { q: "Second question?", a: "Line one. Line two." },
    ]);
  });
  it("returns nothing without an FAQ section", () => {
    expect(extractFaq("## Heading\n\n### Not a FAQ\n\nText")).toEqual([]);
  });
  it("adds FAQPage structured data to articles that have one", () => {
    const a = parseArticle("faq-test", `---\ntitle: T\ndescription: D\ndate: 2026-01-05\nstatus: published\n---\n${md}`)!;
    const html = renderArticle(a);
    expect(html).toContain('"@type":"FAQPage"');
    expect(html).toContain('"@type":"Article"');
  });
});
