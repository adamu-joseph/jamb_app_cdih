/// <reference types="vite-plugin-pwa/client" />

const previewSuffixes = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];

function isLovablePreviewHost(hostname: string): boolean {
  if (!previewSuffixes.some((suffix) => hostname.endsWith(suffix))) return false;
  const firstLabel = hostname.split(".")[0] ?? "";
  return /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/.test(firstLabel);
}

function shouldRefuseRegistration(hostname: string): boolean {
  const isProjectDevelopmentHost = /^project--.+-dev\.(?:lovable\.app|gpt-eng\.com|gptengineer\.run)$/.test(hostname);
  const isLovableProjectDomain =
    hostname === "lovableproject.com" ||
    hostname.endsWith(".lovableproject.com") ||
    hostname === "lovableproject-dev.com" ||
    hostname.endsWith(".lovableproject-dev.com") ||
    hostname === "beta.lovable.dev" ||
    hostname.endsWith(".beta.lovable.dev");

  return isLovablePreviewHost(hostname) || isProjectDevelopmentHost || isLovableProjectDomain;
}

async function unregisterAppWorkers(): Promise<void> {
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(
    registrations.map(async (registration) => {
      const worker = registration.active ?? registration.waiting ?? registration.installing;
      if (!worker) return;
      try {
        if (new URL(worker.scriptURL).pathname === "/sw.js") await registration.unregister();
      } catch {
        // A stale registration must not prevent the app from opening.
      }
    }),
  );
}

export async function registerStudyAppPwa(): Promise<void> {
  if (!("serviceWorker" in navigator)) return;
  const hostname = window.location.hostname.toLowerCase();
  const isEmbedded = window.top !== window;
  const isDisabledByQuery = new URLSearchParams(window.location.search).get("sw") === "off";
  const shouldRegister = import.meta.env.PROD && !isEmbedded && !shouldRefuseRegistration(hostname) && !isDisabledByQuery;

  if (!shouldRegister) {
    await unregisterAppWorkers();
    return;
  }

  const { registerSW } = await import("virtual:pwa-register");
  registerSW({ immediate: true });

  void navigator.serviceWorker.ready
    .then(async (registration) => {
      const cache = await caches.open(`workbox-runtime-${registration.scope}`);
      const currentPath = new URL(window.location.pathname, registration.scope).toString();
      if (!(await cache.match(currentPath))) await cache.add(currentPath);
    })
    .catch(() => undefined);
}