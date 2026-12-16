import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "trosmos",
		compatibilityDate: "2026-12-13",
		compatibilityFlags: [
			"nodejs_compat",
			"nodejs_compat_populate_process_env",
		],
		entrypoint: "@tanstack/react-start/server-entry",
		observability: {
			enabled: true,
		},
		vars: {
			BETTER_AUTH_URL: "https://trosmos-os.YOUR_EXACT_SUBDOMAIN.workers.dev",
			GROK_PROJECT_ID: "self-hosted",
			VITE_AUTH_ENABLED: "true",
		},
	},
});
