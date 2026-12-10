/**
 * Build-time prerendering entry (vite build --ssr). scripts/seo/generate.ts renders every public route
 * to full HTML so crawlers and no-JavaScript visitors receive real page content; the browser then
 * hydrates the same markup (src/main.tsx). Waits for lazy-loaded pages before emitting HTML.
 */
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Writable } from "node:stream";
import { AppRoutes } from "./App";

export const render = (url: string): Promise<string> =>
  new Promise((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _enc, cb) {
        html += chunk.toString();
        cb();
      },
      final(cb) {
        resolve(html);
        cb();
      },
    });
    const { pipe } = renderToPipeableStream(
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>,
      {
        onAllReady: () => pipe(sink),
        onShellError: reject,
        onError: (err) => reject(err),
      },
    );
  });
