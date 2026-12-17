import { defineConfig, triggers } from 'cf/config'

export default defineConfig({
	worker: {
		compatibilityDate: '2026-07-24',
		entrypoint: 'cloudflare/worker.ts',
		name: 'you-mean',
		observability: {
			enabled: true,
		},
		triggers: [
			triggers.fetch({
				pattern: 'frontiernerds.com/api/you-mean*',
			}),
		],
	},
})
