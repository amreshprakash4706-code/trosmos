import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "trosmos",
		compatibilityDate: "2026-12-13",
		compatibilityFlags: [
			"nodejs_compat", "nodejs_compat_populate_process_env",
		],
		entrypoint: "@tanstack/react-start/server-entry",
		observability: {
			enabled: true,
		},
	},
});
