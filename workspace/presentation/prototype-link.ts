export function prototypeLink(entry: { url: string; previewStoryId?: string }, runtimeUrl: string) {
  const runtime = new URL(runtimeUrl);
  const destination = new URL(entry.url, runtime);
  const loopback = (host: string) => ["localhost", "127.0.0.1", "[::1]"].includes(host);
  const storybook = runtime.pathname.endsWith("/iframe.html");
  if (entry.previewStoryId && storybook) {
    const url = new URL("./", runtime);
    url.searchParams.set("path", `/story/${entry.previewStoryId}`);
    url.searchParams.set("nav", "0");
    url.searchParams.set("panel", "0");
    return { href: url.href, target: "_top" as const };
  }
  // Never send a deployed preview to a viewer's own machine.
  if (loopback(destination.hostname) && !loopback(runtime.hostname)) return { href: undefined, target: undefined };
  return { href: entry.url, target: undefined };
}
