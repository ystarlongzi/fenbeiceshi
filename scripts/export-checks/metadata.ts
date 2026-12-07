import assert from "node:assert/strict";
import { canonicalHref, pagePath, type SitePage } from "../../src/lib/routing/pages.ts";
import { text } from "../../src/lib/content/types.ts";
import type { Locale } from "../../src/features/sound-meter/types.ts";
import { escapeText } from "./html.ts";

export function checkPageMetadata(
  html: string,
  page: SitePage,
  locale: Locale,
  titles: Set<string>,
) {
  const path = pagePath(page.id, locale);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, path);
  const canonical = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/g)].map(
    (match) => match[1],
  );
  assert.deepEqual(canonical, [canonicalHref(page.id, locale)], path);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), `标题缺失或重复：${path}`);
  titles.add(title);
  const description = escapeText(text(page.description, locale));
  assert.ok(description, `当前语言缺少描述：${path}`);
  assert.deepEqual(
    [...html.matchAll(/<meta name="description" content="([^"]*)"/g)].map((match) => match[1]),
    [description],
    `静态描述缺失、重复或与当前语言不符：${path}`,
  );
  assert.ok(
    html.includes(`<meta property="og:description" content="${description}"`),
    `分享摘要与静态描述不一致：${path}`,
  );
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  assert.equal(noindex, !page.index, path);
  if (locale === "zh-TW") {
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    const visible = main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    assert.doesNotMatch(
      visible,
      /麦克风|分贝|导出数据|常见问题|准备就绪|测量设置|保存报告/,
      `繁体正文不得回退到简体界面：${path}`,
    );
  }
}
