import { defineProject } from 'vitest/config';
import { quickpickle } from 'quickpickle';

export default defineProject({
	plugins: [
		quickpickle({
			explodeTags: [
				['nojs', 'js'],
				['chromium', 'firefox', 'webkit'],
				['mobile', 'tablet', 'desktop', 'widescreen']
			],
			stepTimeout: 5000,
			worldConfig: {
				port: 5173,
				slowMo: 100,
				defaultBrowserSize: 'mobile',
				stepTimeout: 1000,
				screenshotOptions: {
					mask: ['img'],
					maskColor: 'violet'
				}
			}
		})
	],
	test: {
		name: 'e2e',
		include: ['./**/*.e2e.feature'],
		setupFiles: ['./tests/e2e.steps.ts']
	}
});
