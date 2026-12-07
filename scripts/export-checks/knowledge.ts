import assert from "node:assert/strict";
import { articles } from "../../src/lib/content/articles.ts";
import { text } from "../../src/lib/content/types.ts";
import { href } from "../../src/lib/routing/pages.ts";
import { localize } from "../../src/lib/i18n/text.ts";
import type { Locale } from "../../src/features/sound-meter/types.ts";
import { escapeText } from "./html.ts";

export function checkHomeKnowledge(html: string, locale: Locale) {
  const path = href("meter", locale);
  const knowledge = html.match(
    /<section\b[^>]*id="home-knowledge"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  assert.ok(knowledge, `首页缺少声音知识阅读区：${path}`);
  const lead = knowledge.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
  assert.ok(lead, `首页知识区缺少总导读：${path}`);
  assert.deepEqual(
    [...lead.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]),
    [href("knowledge", locale)],
    `总导读只保留完整目录入口，具体文章统一放在阅读列表：${path}`,
  );
  const articles = [...knowledge.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].filter((match) =>
    /<h3\b/.test(match[2]),
  );
  assert.deepEqual(
    articles.map((match) => match[1].match(/\bhref="([^"]+)"/)?.[1]),
    ["decibel-chart", "phone-accuracy", "noise-health"].map((id) => href(id, locale)),
    `首页应按声音量级、读数准确性、健康影响展示三篇文章：${path}`,
  );
  assert.equal(
    [...knowledge.matchAll(/<a\b/g)].length,
    4,
    `知识区只保留一个目录入口和三篇精选文章：${path}`,
  );
}

export function checkKnowledgeDirectory(html: string, locale: Locale) {
  const path = href("knowledge", locale);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, `知识目录缺少正文：${path}`);
  const toolHelp = main.match(/<section\b[^>]*id="tool-help"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  const knowledgeStart = main.indexOf('id="sound-knowledge"');
  assert.ok(toolHelp && knowledgeStart >= 0, `缺少工具帮助与声音知识分组：${path}`);
  const knowledge = main.slice(knowledgeStart);
  assert.ok(
    main.includes(
      `<h1>${localize(locale, "知识与帮助", "Knowledge &amp; help", "知識與幫助")}</h1>`,
    ),
    `目录标题应与导航一致：${path}`,
  );
  for (const id of ["guide", "how-it-works", "faq", "microphone-help"]) {
    assert.ok(toolHelp.includes(`href="${href(id, locale)}"`), `工具帮助缺少入口：${path} → ${id}`);
    assert.ok(
      !knowledge.includes(`href="${href(id, locale)}"`),
      `工具帮助不应混入声音知识：${path} → ${id}`,
    );
  }
  for (const id of [
    "db-dba",
    "phone-accuracy",
    "dbfs-spl",
    "decibel-chart",
    "noise-health",
    "noise-reduction",
    "hearing-protection",
    "china-noise-standards",
    "workplace-noise-standards",
    "when-professional-meter",
  ]) {
    assert.ok(
      knowledge.includes(`href="${href(id, locale)}"`),
      `声音知识缺少入口：${path} → ${id}`,
    );
    assert.ok(
      !toolHelp.includes(`href="${href(id, locale)}"`),
      `声音知识不应混入工具帮助：${path} → ${id}`,
    );
  }
  const standards = knowledge.match(
    /<section\b[^>]*aria-labelledby="standards-title"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  assert.ok(standards, `知识目录缺少法规与职业标准分组：${path}`);
  assert.deepEqual(
    [...standards.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]),
    ["china-noise-standards", "workplace-noise-standards"].map((id) => href(id, locale)),
    `法规与职业标准分组应保留两篇同语言文章：${path}`,
  );
  const understand = knowledge.match(
    /<section\b[^>]*aria-labelledby="understand-title"[^>]*>([\s\S]*?)<\/section>/,
  )?.[1];
  assert.ok(
    understand?.includes(`href="${href("when-professional-meter", locale)}"`),
    `理解读数分组缺少专业检测选择入口：${path}`,
  );
  for (const article of articles.filter((item) => !item.parentId)) {
    assert.equal(
      main.split(`href="${href(article.id, locale)}"`).length - 1,
      1,
      `知识分组应完整且不重复地保留顶层文章：${path} → ${article.id}`,
    );
    if (article.summary) {
      const summary = escapeText(text(article.summary, locale));
      const description = escapeText(text(article.description, locale));
      assert.ok(main.includes(`<p>${summary}</p>`), `目录缺少文章短摘要：${path} → ${article.id}`);
      if (summary !== description)
        assert.ok(!main.includes(description), `目录不应复用搜索描述：${path} → ${article.id}`);
    }
  }
}
