import type { SelectFieldOption } from "@/components/controls";
import type { ComponentGenerators } from "@/registry/types";
import type { AvatarExpression, BotAvatarShape } from "./bot-avatar";

export interface BotAvatarConfig {
  shape: BotAvatarShape;
  expression: AvatarExpression;
  bodyColor: string;
  size: number;
  trackGaze: boolean;
}

export const BOT_AVATAR_DEFAULT_BODY_COLOR = "#FF4F79";

export const DEFAULT_BOT_AVATAR_CONFIG: BotAvatarConfig = {
  shape: "circle",
  expression: "idle",
  bodyColor: BOT_AVATAR_DEFAULT_BODY_COLOR,
  size: 200,
  trackGaze: true,
};

export const BOT_AVATAR_SHAPE_OPTIONS: readonly SelectFieldOption[] = [
  { value: "squircle", label: "Squircle" },
  { value: "cloud", label: "Cloud" },
  { value: "drop", label: "Drop" },
  { value: "triangle", label: "Triangle" },
  { value: "cube", label: "Cube" },
  { value: "berry", label: "Berry" },
  { value: "circle", label: "Circle" },
];

export const BOT_AVATAR_EXPRESSION_OPTIONS: readonly SelectFieldOption[] = [
  { value: "idle", label: "Idle" },
  { value: "happy", label: "Happy" },
  { value: "excited", label: "Excited" },
  { value: "wink", label: "Wink" },
  { value: "focused", label: "Focus" },
  { value: "confused", label: "Confused" },
  { value: "surprised", label: "Alert" },
  { value: "angry", label: "Angry" },
  { value: "sleepy", label: "Sleepy" },
  { value: "loading", label: "Loading" },
];

export const BOT_AVATAR_COLOR_OPTIONS: readonly SelectFieldOption[] = [
  { value: "#FE4A49", label: "Coral Red", swatch: "#FE4A49" },
  { value: "#2AB7CA", label: "Cyan", swatch: "#2AB7CA" },
  { value: "#FED766", label: "Yellow", swatch: "#FED766" },
  { value: "#71B340", label: "Green", swatch: "#71B340" },
  { value: "#A40E4C", label: "Crimson", swatch: "#A40E4C" },
  { value: "#F85A3E", label: "Orange", swatch: "#F85A3E" },
  { value: "#FF4F79", label: "Pink", swatch: "#FF4F79" },
];

export function buildBotAvatarJsx(config: BotAvatarConfig): string {
  const lines = [
    `import { BotAvatar } from "@/components/ui/bot-avatar";`,
    ``,
    `<BotAvatar`,
    `  shape="${config.shape}"`,
    `  expression="${config.expression}"`,
    `  size={${config.size}}`,
  ];
  if (
    config.bodyColor.toUpperCase() !==
    BOT_AVATAR_DEFAULT_BODY_COLOR.toUpperCase()
  ) {
    lines.push(`  bodyColor="${config.bodyColor}"`);
  }
  if (!config.trackGaze) {
    lines.push(`  trackGaze={false}`);
  }
  lines.push(`/>`);
  return lines.join("\n");
}

export function buildBotAvatarAiPrompt(
  config: BotAvatarConfig,
  cliCommand = "pnpm dlx shadcn@latest add https://interact.dev/r/bot-avatar.json",
): string {
  return [
    "Implement the Bot Avatar component from interact.dev in React + TypeScript.",
    `Install via shadcn CLI: ${cliCommand}`,
    "Dependencies: react, motion",
    "",
    "Render it with this exact configuration:",
    "```tsx",
    buildBotAvatarJsx(config),
    "```",
  ].join("\n");
}

export const botAvatarGenerators: ComponentGenerators<BotAvatarConfig> = {
  buildJsx: buildBotAvatarJsx,
  buildAiPrompt: buildBotAvatarAiPrompt,
};
