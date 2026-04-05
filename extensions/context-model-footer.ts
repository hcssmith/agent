/**
 * Minimal footer showing model on the left, context usage % flush right.
 *
 *   glm-5.1                                   ctx: 42%
 *
 * Updates live via requestRender on branch changes.
 */

import type { ExtensionAPI, ExtensionContext } from "@mariozechner/pi-coding-agent";
import { truncateToWidth, visibleWidth } from "@mariozechner/pi-tui";

export default function (pi: ExtensionAPI) {
    pi.on("session_start", async (_event, ctx: ExtensionContext) => {
        ctx.ui.setFooter((_tui, theme, footerData) => {
            const unsub = footerData.onBranchChange(() => _tui.requestRender());

            return {
                dispose: unsub,
                invalidate() {},
                render(width: number): string[] {
                    const usage = ctx.getContextUsage();
                    const model = ctx.model;

                    const pct = usage?.percent != null ? `${usage.percent.toFixed(0)}%` : "—";
                    const leftSide = theme.fg("dim", model?.id ?? "no-model");
                    const rightSide = theme.fg("dim", "ctx: ") + theme.fg("accent", pct);
                    const pad = " ".repeat(Math.max(1, width - visibleWidth(leftSide) - visibleWidth(rightSide)));
                    return [truncateToWidth(leftSide + pad + rightSide, width)];
                },
            };
        });
    });
}
