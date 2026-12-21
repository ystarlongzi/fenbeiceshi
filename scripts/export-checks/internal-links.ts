import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { activeSite, siteLocales } from "../../src/lib/routing/sites.ts";
import { pagePath, sitePages, SITE_URL } from "../../src/lib/routing/pages.ts";

export async function checkInternalLinks(htmlByPath: ReadonlyMap<string, string>) {
  let links = 0;
  const linkTargets = new Map(htmlByPath);
  const publishedPaths = new Set(
    sitePages.flatMap((page) => siteLocales.map((locale) => pagePath(page.id, locale))),
  );
  for (const [path, html] of htmlByPath) {
    for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)) {
      const target = match[1].replace(/&amp;/g, "&");
      if (!target.startsWith("/") && !target.startsWith("#")) continue;
      // 图片下载指向导出的静态文件，其他链接仍需校验已发布路由与锚点。
      if (/\sdownload(?:=|\s|>)/.test(match[0]) && /^\/[a-z0-9-]+\.png$/.test(target)) {
        const file = await stat(resolve(activeSite.output, target.slice(1)));
        assert.ok(file.isFile() && file.size > 0, `下载图片无效：${path} → ${target}`);
        links += 1;
        continue;
      }
      const url = new URL(target, SITE_URL + path);
      assert.ok(publishedPaths.has(url.pathname), `内部链接未注册：${path} → ${target}`);
      if (!linkTargets.has(url.pathname)) {
        // 原生语言链接会进入新增语种，目标文件也须真实存在。
        const targetHtml = await readFile(
          resolve(activeSite.output, url.pathname.slice(1), "index.html"),
          "utf8",
        ).catch((cause) => {
          throw new Error(`内部链接缺失：${path} → ${target}`, { cause });
        });
        linkTargets.set(url.pathname, targetHtml);
      }
      if (url.hash)
        assert.ok(
          linkTargets.get(url.pathname)?.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`),
          `锚点缺失：${path} → ${target}`,
        );
      links += 1;
    }
  }

  return links;
}
