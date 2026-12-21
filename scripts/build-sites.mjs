import { spawnSync } from "node:child_process";
import { rename, rm, writeFile } from "node:fs/promises";
import { additionalLocaleSettings } from "../src/lib/i18n/additional-locales.ts";
import { writeManifest } from "../deploy/indexnow/manifest.mjs";

// 英文先构建到独立目录，最后保留中文构建的 .next，沿用默认开发与预览入口。
for (const target of ["soundmetergo", "fenbeiceshi"]) {
  const result = spawnSync(
    process.execPath,
    ["node_modules/next/dist/bin/next", "build", "--webpack"],
    {
      stdio: "inherit",
      env: { ...process.env, NEXT_PUBLIC_SITE_TARGET: target },
    },
  );
  if (result.error) throw new Error(`站点构建无法启动：${target}`, { cause: result.error });
  if (result.status !== 0) throw new Error(`站点构建失败：${target}，退出码 ${result.status}`);
  // 移除非本站语言和仅中文站使用的静态资源。
  if (target === "soundmetergo") {
    await rm("out/zh-tw", { recursive: true, force: true });
    await rm("out/google024d40e8849b7703.html");
    await rm("out/alipay-red-packet.png");
  }
  if (target === "fenbeiceshi")
    for (const { prefix } of Object.values(additionalLocaleSettings))
      await rm(`out${prefix}`, { recursive: true, force: true });
  await writeFile("out/_site.txt", `${target}.com\n`);
  await writeManifest("out", `${target}.com`);
  if (target === "soundmetergo") {
    await rm("out-soundmetergo", { recursive: true, force: true });
    await rename("out", "out-soundmetergo");
  }
}
