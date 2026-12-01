"use client";

import { useEffect, useRef, useState } from "react";
import type {
  ComponentDemoProps,
  ComponentPreviewProps,
} from "@/registry/types";
import {
  type AvatarExpression,
  BotAvatar,
  DEFAULT_BOT_BODY_COLOR,
  DEFAULT_BOT_SHAPE,
} from "./bot-avatar";
import type { BotAvatarConfig } from "./config";

const PLAY_EXPRESSIONS: readonly AvatarExpression[] = [
  "excited",
  "happy",
  "wink",
  "surprised",
];

export function BotAvatarPreview({
  className,
  replaySignal,
  previewActive,
}: ComponentPreviewProps) {
  const signal = replaySignal ?? 0;
  const isActive = previewActive ?? signal > 0;
  const [hoverExpression, setHoverExpression] =
    useState<AvatarExpression | null>(null);
  const stepRef = useRef(0);
  const prevSignalRef = useRef(0);

  useEffect(() => {
    if (!isActive || signal <= 0) {
      setHoverExpression(null);
      prevSignalRef.current = signal;
      return;
    }
    if (signal === prevSignalRef.current) return;
    prevSignalRef.current = signal;

    const next = PLAY_EXPRESSIONS[stepRef.current % PLAY_EXPRESSIONS.length];
    stepRef.current += 1;
    setHoverExpression(next);

    const timer = window.setTimeout(() => {
      setHoverExpression(null);
    }, 1400);

    return () => window.clearTimeout(timer);
  }, [isActive, signal]);

  return (
    <BotAvatar
      shape={DEFAULT_BOT_SHAPE}
      expression={hoverExpression ?? "idle"}
      bodyColor={DEFAULT_BOT_BODY_COLOR}
      size={200}
      interactive={true}
      interactivePadding={0}
      tightHitbox={true}
      trackGaze={true}
      enableVibration={false}
      className={className}
    />
  );
}

export function BotAvatarDemo({
  config,
  playKey,
}: ComponentDemoProps<BotAvatarConfig>) {
  const [playExpression, setPlayExpression] = useState<AvatarExpression | null>(
    null,
  );
  const playStepRef = useRef(0);
  const prevPlayKeyRef = useRef(playKey ?? 0);
  const configExpressionRef = useRef(config.expression);
  configExpressionRef.current = config.expression;

  useEffect(() => {
    const currentKey = playKey ?? 0;
    if (currentKey <= 0 || currentKey === prevPlayKeyRef.current) {
      prevPlayKeyRef.current = currentKey;
      return;
    }
    prevPlayKeyRef.current = currentKey;

    const pool = PLAY_EXPRESSIONS.filter(
      (item) => item !== configExpressionRef.current,
    );
    const next = pool[playStepRef.current % pool.length];
    playStepRef.current += 1;
    setPlayExpression(next);

    const timer = window.setTimeout(() => {
      setPlayExpression(null);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [playKey]);

  return (
    <BotAvatar
      shape={config.shape}
      expression={playExpression ?? config.expression}
      bodyColor={config.bodyColor}
      size={config.size}
      interactive={true}
      trackGaze={config.trackGaze}
      enableVibration={true}
    />
  );
}
