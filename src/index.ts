/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const instance = env.AI_SEARCH.get('shrill-bonus-44df');

		const res = await instance.items.upload('test.md', '# Hello World\nThis is a test file for AI Search.');

		console.log(res);

		return new Response('Hello World!');
	},
} satisfies ExportedHandler<Env>;
