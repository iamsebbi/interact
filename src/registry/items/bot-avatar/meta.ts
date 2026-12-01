import type { ComponentMeta } from "@/registry/types";
import { type BotAvatarConfig, DEFAULT_BOT_AVATAR_CONFIG } from "./config";

export const botAvatarMeta: ComponentMeta<BotAvatarConfig> = {
  slug: "bot-avatar",
  title: "Bot Avatar",
  shortTitle: "Bot Avatar",
  tagline:
    "Interactive 2.5D SVG avatar with 3D gaze tracking, organic blinking, 7 body shapes, and 10 expressions",
  description:
    "A 100×100 interactive SVG character whose body silhouette, 2.5D gaze projection, and facial rigs run on spring physics and direct DOM transforms. Includes 7 organic body shapes, 10 expression presets, randomized blinking, and tactile tap, long-press pet, and poke reactions.\nMade for AI companions, onboarding mascots, assistant presence indicators, and playful empty states.",
  categories: ["Effects"],
  masonryHeight: 310,
  cardHeightClass: "h-[280px] sm:h-[310px]",
  gridScale: 0.88,
  previewBounds: { width: 200, height: 200 },
  dependencies: ["react", "motion"],
  sourceFiles: ["src/registry/items/bot-avatar/bot-avatar.tsx"],
  defaultConfig: DEFAULT_BOT_AVATAR_CONFIG,
  props: [
    {
      name: "shape",
      type: '"squircle" | "cloud" | "drop" | "triangle" | "cube" | "berry" | "circle"',
      defaultValue: '"circle"',
      description: "Body silhouette and 3D facial projection surface profile.",
    },
    {
      name: "expression",
      type: '"idle" | "happy" | "excited" | "wink" | "focused" | "confused" | "surprised" | "angry" | "sleepy" | "loading"',
      defaultValue: '"idle"',
      description:
        "Active eye geometry and idle/reactive body animation state.",
    },
    {
      name: "size",
      type: "number",
      defaultValue: "180",
      description: "Rendered SVG width and height in pixels.",
    },
    {
      name: "bodyColor",
      type: "string",
      defaultValue: '"#FF4F79"',
      description: "Primary body fill color (hex or CSS color).",
    },
    {
      name: "eyeColor",
      type: "string",
      defaultValue: '"#262626"',
      description: "Eye and facial detail stroke/fill color.",
    },
    {
      name: "trackGaze",
      type: "boolean",
      defaultValue: "true",
      description: "Enables proximity pointer/cursor 3D eye & head tracking.",
    },
    {
      name: "interactive",
      type: "boolean",
      defaultValue: "true",
      description:
        "Enables tap bounce, long-press pet, rapid poke annoyance, and sleepy wake reactions.",
    },
    {
      name: "enableVibration",
      type: "boolean",
      defaultValue: "true",
      description:
        "Triggers navigator.vibrate haptic feedback on supported devices.",
    },
    {
      name: "onTap",
      type: "() => void",
      defaultValue: "undefined",
      description: "Callback fired whenever the interactive avatar is tapped.",
    },
  ],
  howItWorks: [
    {
      title: "2.5D surface projection",
      description:
        "Each body shape defines a surface profile that projects and curves eye and facial transforms across a 3D matrix using useMotionValue and useSpring as the pointer approaches.",
    },
    {
      title: "Autonomous blink & expression poses",
      description:
        "10 expression presets morph SVG eye paths with AnimatePresence, layered over an organic randomized single/double blink timer and idle body motion loops.",
    },
    {
      title: "Tactile gesture reactions",
      description:
        "Directional poke physics (head boop squash, under-bounce, and cheek nudge with poked-eye wink), long-press petting, sleepy doze-and-startle, and rapid poke annoyance animate smoothly while respecting useReducedMotion and optional haptic vibration.",
    },
  ],
};
