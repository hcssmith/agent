/**
 * Minimal header showing only pi + version.
 *
 * Replaces the built-in header (logo + keybinding hints) with just:
 *   pi v0.65.0
 *
 * The [Extensions] list is rendered separately by pi and is unaffected.
 */

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { VERSION } from "@mariozechner/pi-coding-agent";

export default function (pi: ExtensionAPI) {
	pi.on("session_start", async (_event, ctx) => {
		if (ctx.hasUI) {
			ctx.ui.setHeader((_tui, theme) => ({
				render(_width: number): string[] {
					return [theme.bold(theme.fg("accent", "pi")) + theme.fg("dim", ` v${VERSION}`)];
				},
				invalidate() {},
			}));
		}
	});
}
