import 'dotenv/config';
import '@quickpickle/playwright/world';
import '@quickpickle/playwright/actions';
import '@quickpickle/playwright/outcomes';
import { Given, When, Then, After, AfterStep, Before } from 'quickpickle';
import type { PlaywrightWorld } from '@quickpickle/playwright';
import { randomUUID } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

const { SUPABASE_SECRET_KEY, PUBLIC_SUPABASE_URL } = process.env;
if (!PUBLIC_SUPABASE_URL || !SUPABASE_SECRET_KEY) {
	throw new Error('PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY must be set in the environment');
}

// This comes from config.toml
const projectRef = 'unconf';

const supabase = createClient(PUBLIC_SUPABASE_URL, SUPABASE_SECRET_KEY);

export async function ensureVerifiedUser(world:PlaywrightWorld, name:string): Promise<void> {
	if (world?.data?.users?.[name]) return
	world.data.users = world.data.users || {};
	const email = randomUUID() + '@example.com';
	const password = randomUUID();
	const { data, error } = await supabase.auth.admin.createUser({
		email,
		password,
		email_confirm: true
	});
	if (error) {
		throw new Error(`Failed to create user ${name}: ${error.message}`);
	}
	world.data.users[name] = {
		email,
		password,
		user: data.user,
	};
}

export async function loginUser(world: PlaywrightWorld, name: string): Promise<void> {
	let url = new URL('/user', world.baseUrl);
    await world.page.goto(url.href, { timeout: world.worldConfig.stepTimeout });
	try {
		await world.getLocator(world.page, 'Sign out', 'button').click({ timeout:50 });
	} catch (e) {}
	await world.getLocator(world.page, 'Email', 'input').fill(world.data.users[name].email);
	await world.getLocator(world.page, 'Passphrase', 'input').fill(world.data.users[name].password);
	await world.getLocator(world.page, 'Sign in', 'button').click();
}

Given('I am logged in as {string}', async function (world: PlaywrightWorld, name: string) {
	await ensureVerifiedUser(world, name);
	await loginUser(world, name);
});

Given('I am logged in', async function (world: PlaywrightWorld) {
	await ensureVerifiedUser(world, 'User');
	await loginUser(world, 'User');
});

Before(async function (world: PlaywrightWorld) {
	await world.page.goto(world.baseUrl.toString());
});

After(async function (world: PlaywrightWorld) {
	if (world.info.errors.length > 0) {
		console.log(await world.page.evaluate(async () => await localStorage.getItem('sb-unconf-auth-token')));
		world.worldConfig.screenshotDir = 'errors';
		await world.screenshot();
	}
});