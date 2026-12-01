"use client";

import { SelectField, Slider, Switch } from "@/components/controls";
import type { ComponentInspectorProps } from "@/registry/types";
import {
  type AvatarExpression,
  BOT_AVATAR_SHAPES,
  type BotAvatarShape,
} from "./bot-avatar";
import {
  BOT_AVATAR_COLOR_OPTIONS,
  BOT_AVATAR_EXPRESSION_OPTIONS,
  BOT_AVATAR_SHAPE_OPTIONS,
  type BotAvatarConfig,
  DEFAULT_BOT_AVATAR_CONFIG,
} from "./config";

const SHAPE_PATH_BY_ID: Record<string, string> = Object.fromEntries(
  BOT_AVATAR_SHAPES.map((s) => [s.id, s.path]),
);

export function BotAvatarInspector({
  config,
  onChange,
}: ComponentInspectorProps<BotAvatarConfig>) {
  const patch = (next: Partial<BotAvatarConfig>) =>
    onChange({ ...config, ...next });

  return (
    <div className="flex flex-col gap-2 text-xs">
      <SelectField
        label="Shape"
        value={config.shape}
        options={BOT_AVATAR_SHAPE_OPTIONS}
        onValueChange={(next) => patch({ shape: next as BotAvatarShape })}
        renderIcon={(option, { isSelected, inTrigger }) =>
          inTrigger ? null : (
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="size-4 shrink-0"
            >
              <path
                d={SHAPE_PATH_BY_ID[option.value]}
                fill={isSelected ? config.bodyColor : "currentColor"}
                fillOpacity={isSelected ? 1 : 0.45}
              />
            </svg>
          )
        }
      />

      <SelectField
        label="Expression"
        value={config.expression}
        options={BOT_AVATAR_EXPRESSION_OPTIONS}
        onValueChange={(next) =>
          patch({ expression: next as AvatarExpression })
        }
      />

      <SelectField
        label="Color"
        value={config.bodyColor}
        options={BOT_AVATAR_COLOR_OPTIONS}
        onValueChange={(bodyColor) => patch({ bodyColor })}
      />

      <Slider
        label="Size"
        value={config.size}
        min={64}
        max={280}
        step={4}
        unit="px"
        defaultValue={DEFAULT_BOT_AVATAR_CONFIG.size}
        onValueChange={(size) => patch({ size })}
      />

      <Switch
        label="Follow"
        checked={config.trackGaze}
        onCheckedChange={(trackGaze) => patch({ trackGaze })}
        aria-label="Toggle pointer follow"
      />
    </div>
  );
}
