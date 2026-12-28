import { defineConfig } from "astro/config";

// No adapter on purpose: every page is built ahead of time as plain HTML.
// The API is a separate Worker in worker/.
export default defineConfig({});
