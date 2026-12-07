import assert from "node:assert/strict";
import test, { before } from "node:test";
import { breadcrumbData, pageMetadata } from "./metadata.ts";
import { canonicalHref, pageById, contents } from "../routing/pages.ts";
import { text } from "../content/types.ts";
import { locales } from "../i18n/locales.ts";
import { localize } from "../i18n/text.ts";
import { prepareLocale } from "../i18n/load-messages.ts";

before(async () => {
  await Promise.all(locales.map(prepareLocale));
});

test("重点页面的简繁描述完整、独立且同步到分享摘要", () => {
  const descriptions = new Set<string>();
  for (const id of [
    "meter",
    "decibel-chart",
    "guide",
    "calibration",
    "faq",
    "about",
    "noise-reduction",
    "microphone-help",
    "phone-accuracy",
    "decibel-65-75",
    "decibel-98",
    "decibel-100",
    "decibel-80-110",
  ]) {
    for (const locale of ["zh-CN", "zh-TW"] as const) {
      const metadata = pageMetadata(id, locale);
      const description = text(pageById(id).description, locale);
      const length = [...description].length;
      assert.ok(length >= 150 && length <= 160, `${id} / ${locale}：${length}`);
      assert.ok(!descriptions.has(description), `描述重复：${id} / ${locale}`);
      descriptions.add(description);
      assert.equal(metadata.description, description);
      assert.equal(metadata.openGraph?.description, description);
    }
  }
});

test("27 种语言帮助页与知识文章的面包屑归属知识与帮助", () => {
  for (const locale of locales) {
    for (const id of [
      "guide",
      "how-it-works",
      "faq",
      "calibration",
      "microphone-help",
      "noise-reduction",
      "hearing-protection",
      "china-noise-standards",
      "workplace-noise-standards",
      "when-professional-meter",
    ]) {
      const items = breadcrumbData(id, locale).itemListElement;
      assert.deepEqual(
        items.map((item) => item.item),
        ["meter", "knowledge", id].map((page) => canonicalHref(page, locale)),
      );
      assert.equal(items[1].name, localize(locale, "知识与帮助", "Knowledge & help", "知識與幫助"));
    }
  }
});

test("目录短摘要保留简繁阅读长度，其他语言沿用原描述", () => {
  for (const id of ["microphone-help", "phone-accuracy", "decibel-chart", "noise-reduction"]) {
    const content = contents.find((item) => item.id === id);
    assert.ok(content?.summary, id);
    for (const locale of locales) {
      const summary = text(content.summary, locale);
      const description = pageMetadata(id, locale).description;
      if (locale === "zh-CN" || locale === "zh-TW") {
        assert.ok([...summary].length <= 100, `${id} / ${locale}`);
        assert.notEqual(summary, description);
      } else assert.equal(summary, description, `${id} / ${locale}`);
    }
  }
});

test("声音详情保留对照表父级，关于与隐私保持独立", () => {
  for (const locale of locales) {
    const detail = breadcrumbData("decibel-40", locale).itemListElement;
    assert.deepEqual(
      detail.map((item) => item.item),
      ["meter", "knowledge", "decibel-chart", "decibel-40"].map((id) => canonicalHref(id, locale)),
    );
    for (const id of ["about", "privacy"]) {
      assert.deepEqual(
        breadcrumbData(id, locale).itemListElement.map((item) => item.item),
        ["meter", id].map((page) => canonicalHref(page, locale)),
      );
    }
  }
});
