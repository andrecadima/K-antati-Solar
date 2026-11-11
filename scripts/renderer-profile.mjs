import { chromium } from "@playwright/test";
import { writeFileSync } from "node:fs";
import { cpus } from "node:os";
const b = await chromium.launch({ headless: true, channel: "chrome" }),
  p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.addInitScript(() => {
  const raf = requestAnimationFrame.bind(window);
  window.qaTick = 0;
  window.qaFrames = [];
  window.requestAnimationFrame = (cb) =>
    raf((t) => {
      window.qaTick = t;
      cb(t);
    });
  for (const C of [
    window.WebGL2RenderingContext,
    window.WebGLRenderingContext,
  ]) {
    if (!C) continue;
    for (const method of [
      "drawElements",
      "drawArrays",
      "drawElementsInstanced",
      "drawArraysInstanced",
    ]) {
      const original = C.prototype[method];
      if (typeof original !== "function") continue;
      C.prototype[method] = function (...args) {
        if (window.qaRun && window.qaFrames.at(-1) !== window.qaTick)
          window.qaFrames.push(window.qaTick);
        return original.apply(this, args);
      };
    }
  }
});
await p.goto("http://127.0.0.1:3102/#instalacion");
await p
  .getByRole("button", { name: "Etapa 1: Evaluación", exact: true })
  .click();
await p.locator(".stage-sticky canvas").waitFor();
await p.waitForTimeout(1000);
await p.evaluate(() => {
  window.qaFrames = [];
  window.qaRun = true;
});
await p.getByRole("button", { name: "Etapa 5: Módulos", exact: true }).click();
await p.waitForTimeout(2000);
await p.getByRole("button", { name: "Etapa 8: Soporte", exact: true }).click();
await p.waitForTimeout(2000);
const frames = await p.evaluate(() => {
  window.qaRun = false;
  return window.qaFrames;
});
await b.close();
const intervals = frames
  .slice(1)
  .map((t, i) => t - frames[i])
  .filter((t) => t >= 5 && t <= 100)
  .sort((a, b) => a - b);
const median = intervals[Math.floor(intervals.length / 2)];
const report = {
  host: cpus()[0].model,
  viewport: "1440x900",
  browser: "Chrome headless local",
  renderedFrames: frames.length,
  samples: intervals.length,
  medianFrameMs: median,
  medianFPS: 1000 / median,
  limitation:
    "Medición del host local durante transiciones; no acredita Android físico ni la pantalla de feria.",
};
writeFileSync(
  "output/qa/round2/renderer-profile.json",
  JSON.stringify(report, null, 2),
);
console.log(report);
