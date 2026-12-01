"use client";

import {
  AnimatePresence,
  type AnimationPlaybackControls,
  animate,
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  type FC,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

export type AvatarExpression =
  | "idle"
  | "happy"
  | "excited"
  | "wink"
  | "focused"
  | "confused"
  | "surprised"
  | "angry"
  | "sleepy"
  | "loading";

export type BotAvatarShape =
  | "squircle"
  | "cloud"
  | "drop"
  | "triangle"
  | "cube"
  | "berry"
  | "circle";

export interface BotBodyColor {
  id: string;
  hex: string;
  label: string;
}

export interface BotSurfaceProfile {
  centerX: number;
  centerY: number;
  rx: number;
  ry: number;
  yaw0: number;
  pitch0: number;
  roll0: number;
  maxYaw: number;
  maxPitch: number;
  eyeLonDeg: number;
  eyeLatDeg: number;
  flatness: number;
  topTaper: number;
}

export interface BotShapeDefinition {
  id: BotAvatarShape;
  label: string;
  path: string;
  eyeOffset: { x: number; y: number };
  eyeScale?: number;
  eyeTilt?: number;
  surface: BotSurfaceProfile;
}

export const BOT_BODY_COLORS: readonly BotBodyColor[] = [
  { id: "coral", hex: "#FE4A49", label: "Coral Red" },
  { id: "cyan", hex: "#2AB7CA", label: "Cyan" },
  { id: "yellow", hex: "#FED766", label: "Yellow" },
  { id: "green", hex: "#71B340", label: "Green" },
  { id: "crimson", hex: "#A40E4C", label: "Crimson" },
  { id: "orange", hex: "#F85A3E", label: "Orange" },
  { id: "pink", hex: "#FF4F79", label: "Pink" },
] as const;

export const BOT_AVATAR_SHAPES: readonly BotShapeDefinition[] = [
  {
    id: "squircle",
    label: "Squircle",
    path: "M 37.78 12.40 H 62.22 C 72.09 12.40, 78.39 13.90, 82.24 17.76 C 86.10 21.61, 87.60 27.91, 87.60 37.78 V 62.22 C 87.60 72.09, 86.10 78.39, 82.24 82.24 C 78.39 86.10, 72.09 87.60, 62.22 87.60 H 37.78 C 27.91 87.60, 21.61 86.10, 17.76 82.24 C 13.90 78.39, 12.40 72.09, 12.40 62.22 V 37.78 C 12.40 27.91, 13.90 21.61, 17.76 17.76 C 21.61 13.90, 27.91 12.40, 37.78 12.40 Z",
    eyeOffset: { x: 0, y: 0 },
    eyeScale: 1.07,
    eyeTilt: 0,
    surface: {
      centerX: 50,
      centerY: 51,
      rx: 38,
      ry: 38,
      yaw0: 0,
      pitch0: -2,
      roll0: 0,
      maxYaw: 24,
      maxPitch: 21,
      eyeLonDeg: 17.5,
      eyeLatDeg: -2,
      flatness: 0.65,
      topTaper: 0,
    },
  },
  {
    id: "cloud",
    label: "Cloud",
    path: "M 25.87 31.13 A 23.92 24.84 0 0 1 72.32 32.18 A 19.76 20.52 0 0 1 80.66 71.56 A 19.76 20.52 0 0 1 50.01 83.46 A 19.76 20.52 0 0 1 19.12 70.37 A 19.76 20.52 0 0 1 25.87 31.13 Z",
    eyeOffset: { x: -2, y: 1 },
    eyeScale: 1.03,
    eyeTilt: 0,
    surface: {
      centerX: 48.5,
      centerY: 52.5,
      rx: 41,
      ry: 34,
      yaw0: 0,
      pitch0: -2,
      roll0: 0,
      maxYaw: 24,
      maxPitch: 19,
      eyeLonDeg: 16,
      eyeLatDeg: -1.5,
      flatness: 0.38,
      topTaper: 0.12,
    },
  },
  {
    id: "drop",
    label: "Drop",
    path: "M 50.00 7.88 C 60.35 7.88, 86.80 38.12, 86.80 59.72 C 86.80 78.80, 70.32 92.12, 50.00 92.12 C 29.68 92.12, 13.20 78.80, 13.20 59.72 C 13.20 38.12, 39.65 7.88, 50.00 7.88 Z",
    eyeOffset: { x: 4, y: 6 },
    eyeScale: 0.99,
    eyeTilt: 0,
    surface: {
      centerX: 53.5,
      centerY: 57,
      rx: 36,
      ry: 35,
      yaw0: 4,
      pitch0: -2,
      roll0: 0,
      maxYaw: 22,
      maxPitch: 20,
      eyeLonDeg: 17.5,
      eyeLatDeg: 0,
      flatness: 0.15,
      topTaper: 0.36,
    },
  },
  {
    id: "triangle",
    label: "Triangle",
    path: "M 30.45 26.40 C 43.16 3.29, 56.84 3.29, 69.55 26.40 C 74.98 36.28, 80.58 46.45, 86.00 56.33 C 98.37 78.82, 91.12 90.93, 65.30 90.93 C 55.20 90.93, 44.80 90.93, 34.70 90.93 C 8.88 90.93, 1.63 78.82, 14.00 56.33 C 19.42 46.45, 25.02 36.28, 30.45 26.40 Z",
    eyeOffset: { x: -1, y: 11 },
    eyeScale: 1.01,
    eyeTilt: -5,
    surface: {
      centerX: 49,
      centerY: 62.5,
      rx: 39,
      ry: 31,
      yaw0: 0,
      pitch0: -2,
      roll0: -5,
      maxYaw: 21,
      maxPitch: 18,
      eyeLonDeg: 16.5,
      eyeLatDeg: 0,
      flatness: 0.35,
      topTaper: 0.42,
    },
  },
  {
    id: "cube",
    label: "Cube",
    path: "M 37.46 12.31 Q 44.45 8.92, 52.11 10.23 L 82.30 15.38 Q 89.96 16.69, 89.96 24.46 L 89.96 66.64 Q 89.96 74.41, 83.01 77.89 L 63.61 87.59 Q 56.66 91.06, 49.00 89.79 L 17.70 84.57 Q 10.04 83.29, 10.04 75.52 L 10.04 33.34 Q 10.04 25.57, 17.03 22.19 Z",
    eyeOffset: { x: -8, y: 8 },
    eyeScale: 1.01,
    eyeTilt: 0,
    surface: {
      centerX: 43,
      centerY: 59,
      rx: 32,
      ry: 33,
      yaw0: -4,
      pitch0: -4,
      roll0: 0,
      maxYaw: 16,
      maxPitch: 18,
      eyeLonDeg: 18.5,
      eyeLatDeg: 0,
      flatness: 0.78,
      topTaper: 0,
    },
  },
  {
    id: "berry",
    label: "Berry",
    path: "M 34.90 18.37 A 19.44 19.44 0 0 1 70.14 19.93 A 19.44 19.44 0 0 1 86.88 52.48 A 19.44 19.44 0 0 1 66.05 81.89 A 19.44 19.44 0 0 1 30.87 79.92 A 19.44 19.44 0 0 1 13.12 47.53 A 19.44 19.44 0 0 1 34.90 18.37 Z",
    eyeOffset: { x: -2, y: 0 },
    eyeScale: 1.02,
    eyeTilt: 0,
    surface: {
      centerX: 48.5,
      centerY: 51.5,
      rx: 40,
      ry: 40,
      yaw0: -3,
      pitch0: -2,
      roll0: 0,
      maxYaw: 24,
      maxPitch: 21,
      eyeLonDeg: 16.5,
      eyeLatDeg: -1.5,
      flatness: 0.22,
      topTaper: 0,
    },
  },
  {
    id: "circle",
    label: "Circle",
    path: "M 50.00 9.05 A 40.95 40.95 0 1 1 50.00 90.95 A 40.95 40.95 0 1 1 50.00 9.05 Z",
    eyeOffset: { x: 10, y: 5 },
    eyeScale: 1.02,
    eyeTilt: -12,
    surface: {
      centerX: 50,
      centerY: 50,
      rx: 40.95,
      ry: 40.95,
      yaw0: 15,
      pitch0: -5.5,
      roll0: -12,
      maxYaw: 24,
      maxPitch: 21,
      eyeLonDeg: 16.5,
      eyeLatDeg: 2.5,
      flatness: 0,
      topTaper: 0,
    },
  },
] as const;

export const DEFAULT_BOT_BODY_COLOR = "#FF4F79";
export const DEFAULT_BOT_SHAPE: BotAvatarShape = "circle";
export const BOT_EYE_COLOR = "#262626";

export const BOT_EXPRESSIONS: readonly {
  id: AvatarExpression;
  label: string;
}[] = [
  { id: "idle", label: "Idle" },
  { id: "happy", label: "Happy" },
  { id: "excited", label: "Excited" },
  { id: "wink", label: "Wink" },
  { id: "focused", label: "Focus" },
  { id: "confused", label: "Confused" },
  { id: "surprised", label: "Alert" },
  { id: "angry", label: "Angry" },
  { id: "sleepy", label: "Sleepy" },
  { id: "loading", label: "Loading" },
] as const;

type FacialExpression = Exclude<AvatarExpression, "loading">;
type AvatarReaction = "none" | "petted" | "annoyed" | "startled" | "nod-waking";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_SLEEPY = [0.42, 0, 0.58, 1] as const;
const EASE_NOD = [0.4, 0, 0.2, 1] as const;

const DEG_TO_RAD = Math.PI / 180;

const loopAxis = (duration: number, times?: readonly number[]) => ({
  duration,
  ...(times ? { times: [...times] } : undefined),
  repeat: Number.POSITIVE_INFINITY,
  ease: "easeInOut" as const,
});

const settleAxis = (duration: number, ease: readonly number[] = EASE_OUT) => ({
  duration,
  ease: [...ease],
});

interface BodyMotionSpec {
  animate: {
    x: number | number[];
    y: number | number[];
    rotate: number | number[];
    scaleX: number | number[];
    scaleY: number | number[];
  };
  transition: Record<string, unknown>;
}

const IDLE_BODY_TIMES = [0, 0.17, 0.25, 0.43, 0.51, 0.69, 0.75, 0.88, 0.95, 1];
const CONFUSED_BODY_TIMES = [0, 0.18, 0.48, 0.64, 0.86, 1];
const ANGRY_BODY_TIMES = [0, 0.16, 0.24, 0.44, 0.54, 0.74, 0.86, 1];

const BODY_IDLE_MOTION: Record<AvatarExpression, BodyMotionSpec> = {
  idle: {
    animate: {
      x: [0, 0, 3.6, 3.6, -3.6, -3.6, -2.0, -2.0, 0, 0],
      y: [0, -1.5, -4.0, -3.0, 1.2, 0.5, -3.2, -2.4, 0, 0],
      rotate: [0, -0.5, 3.8, 3.2, -4.0, -3.4, -2.4, -1.8, 0.4, 0],
      scaleX: [1, 1.01, 0.985, 1, 0.985, 1, 0.99, 1, 1.005, 1],
      scaleY: [1, 0.99, 1.02, 1, 1.02, 1, 1.015, 1, 0.995, 1],
    },
    transition: {
      x: loopAxis(8.4, IDLE_BODY_TIMES),
      y: loopAxis(8.4, IDLE_BODY_TIMES),
      rotate: loopAxis(8.4, IDLE_BODY_TIMES),
      scaleX: loopAxis(8.4, IDLE_BODY_TIMES),
      scaleY: loopAxis(8.4, IDLE_BODY_TIMES),
    },
  },
  happy: {
    animate: {
      x: 0,
      y: [0, -7, 0],
      rotate: [-2.8, 2.8, -2.8],
      scaleX: [1.02, 0.98, 1.02],
      scaleY: [0.98, 1.03, 0.98],
    },
    transition: {
      x: { duration: 0.25 },
      y: loopAxis(1.9),
      rotate: loopAxis(3.2),
      scaleX: loopAxis(1.9),
      scaleY: loopAxis(1.9),
    },
  },
  excited: {
    animate: {
      x: 0,
      y: [0, -8.5, 1.5, -6, 0],
      rotate: [0, -3.6, 3.6, -2.2, 0],
      scaleX: [1, 0.955, 1.045, 0.97, 1],
      scaleY: [1, 1.055, 0.955, 1.035, 1],
    },
    transition: {
      x: { duration: 0.22 },
      y: loopAxis(1.45),
      rotate: loopAxis(1.45),
      scaleX: loopAxis(1.45),
      scaleY: loopAxis(1.45),
    },
  },
  wink: {
    animate: {
      x: [0, 2.5, 0],
      y: [0, -4.5, 0],
      rotate: [1.5, 4.5, 1.5],
      scaleX: 1,
      scaleY: 1,
    },
    transition: {
      x: loopAxis(3.6),
      y: loopAxis(2.8),
      rotate: loopAxis(3.6),
      scaleX: { duration: 0.2 },
      scaleY: { duration: 0.2 },
    },
  },
  focused: {
    animate: {
      x: [-2.5, 2.5, -2.5],
      y: [0, -2, 0],
      rotate: [-2.2, 2.2, -2.2],
      scaleX: 1,
      scaleY: 1,
    },
    transition: {
      x: loopAxis(4.8),
      y: loopAxis(2.4),
      rotate: loopAxis(4.8),
      scaleX: { duration: 0.2 },
      scaleY: { duration: 0.2 },
    },
  },
  confused: {
    animate: {
      x: [0, -1.8, -1.8, 1.4, 1.4, 0],
      y: [0, -1.0, -1.0, 0, 0, 0],
      rotate: [0, -4.8, -4.2, 3.2, 2.8, 0],
      scaleX: 1,
      scaleY: 1,
    },
    transition: {
      x: loopAxis(5.4, CONFUSED_BODY_TIMES),
      y: loopAxis(5.4, CONFUSED_BODY_TIMES),
      rotate: loopAxis(5.4, CONFUSED_BODY_TIMES),
      scaleX: { duration: 0.22 },
      scaleY: { duration: 0.22 },
    },
  },
  surprised: {
    animate: {
      x: 0,
      y: [0, -7, -2, -4, 0],
      rotate: [0, -2.5, 2, 0],
      scaleX: [1, 0.96, 1.02, 1],
      scaleY: [1, 1.05, 0.98, 1],
    },
    transition: {
      x: { duration: 0.2 },
      y: loopAxis(1.2),
      rotate: loopAxis(1.2),
      scaleX: loopAxis(1.2),
      scaleY: loopAxis(1.2),
    },
  },
  angry: {
    animate: {
      x: [0, 0, -2.4, -2.4, 2.4, 2.4, 0, 0],
      y: [0, 1.6, 0.8, 1.8, 0.8, 1.8, 1.2, 0],
      rotate: [0, -1.5, -3.0, -2.4, 3.0, 2.4, -0.8, 0],
      scaleX: [1, 1.03, 1.01, 1.035, 1.01, 1.035, 1.015, 1],
      scaleY: [1, 0.968, 0.99, 0.962, 0.99, 0.962, 0.985, 1],
    },
    transition: {
      x: loopAxis(5.4, ANGRY_BODY_TIMES),
      y: loopAxis(5.4, ANGRY_BODY_TIMES),
      rotate: loopAxis(5.4, ANGRY_BODY_TIMES),
      scaleX: loopAxis(5.4, ANGRY_BODY_TIMES),
      scaleY: loopAxis(5.4, ANGRY_BODY_TIMES),
    },
  },
  sleepy: {
    animate: {
      x: 0,
      y: [0, 3.6, 0],
      scaleX: [1, 1.03, 1],
      scaleY: [1, 0.962, 1],
      rotate: [0, -1.8, 0, 1.8, 0],
    },
    transition: {
      x: { duration: 0.2 },
      y: loopAxis(4.6),
      scaleX: loopAxis(4.6),
      scaleY: loopAxis(4.6),
      rotate: loopAxis(7.2),
    },
  },
  loading: {
    animate: { x: 0, y: [0, -2.5, 0], rotate: 0, scaleX: 1, scaleY: 1 },
    transition: {
      x: { duration: 0.2 },
      y: loopAxis(2.8),
      rotate: { duration: 0.2 },
      scaleX: { duration: 0.2 },
      scaleY: { duration: 0.2 },
    },
  },
};

interface EyePose {
  leftPath: string;
  rightPath: string;
}

// All 9 poses share identical SVG command topology (M + 8×C + Z) for smooth path morphing.
const EYE_POSES: Record<FacialExpression, EyePose> = {
  idle: {
    leftPath:
      "M 32.80 46.70 C 32.80 43.55, 35.35 41.00, 38.50 41.00 C 38.50 41.00, 38.50 41.00, 38.50 41.00 C 41.65 41.00, 44.20 43.55, 44.20 46.70 C 44.20 50.90, 44.20 55.10, 44.20 59.30 C 44.20 62.45, 41.65 65.00, 38.50 65.00 C 38.50 65.00, 38.50 65.00, 38.50 65.00 C 35.35 65.00, 32.80 62.45, 32.80 59.30 C 32.80 55.10, 32.80 50.90, 32.80 46.70 Z",
    rightPath:
      "M 55.80 46.70 C 55.80 43.55, 58.35 41.00, 61.50 41.00 C 61.50 41.00, 61.50 41.00, 61.50 41.00 C 64.65 41.00, 67.20 43.55, 67.20 46.70 C 67.20 50.90, 67.20 55.10, 67.20 59.30 C 67.20 62.45, 64.65 65.00, 61.50 65.00 C 61.50 65.00, 61.50 65.00, 61.50 65.00 C 58.35 65.00, 55.80 62.45, 55.80 59.30 C 55.80 55.10, 55.80 50.90, 55.80 46.70 Z",
  },
  happy: {
    leftPath:
      "M 29.44 57.75 C 28.76 56.76, 28.72 55.46, 29.33 54.42 C 33.25 47.79, 43.75 47.79, 47.67 54.42 C 48.28 55.46, 48.24 56.76, 47.56 57.75 C 47.04 58.51, 46.21 59.00, 45.30 59.09 C 44.10 59.20, 42.94 58.61, 42.33 57.58 C 40.69 54.81, 36.31 54.81, 34.67 57.58 C 34.06 58.61, 32.90 59.20, 31.70 59.09 C 30.79 59.00, 29.96 58.51, 29.44 57.75 Z",
    rightPath:
      "M 52.44 57.75 C 51.76 56.76, 51.72 55.46, 52.33 54.42 C 56.25 47.79, 66.75 47.79, 70.67 54.42 C 71.28 55.46, 71.24 56.76, 70.56 57.75 C 70.04 58.51, 69.21 59.00, 68.30 59.09 C 67.10 59.20, 65.94 58.61, 65.33 57.58 C 63.69 54.81, 59.31 54.81, 57.67 57.58 C 57.06 58.61, 55.90 59.20, 54.70 59.09 C 53.79 59.00, 52.96 58.51, 52.44 57.75 Z",
  },
  excited: {
    leftPath:
      "M 32.27 44.76 C 32.64 41.25, 35.79 38.70, 39.31 39.07 C 39.31 39.07, 39.31 39.07, 39.31 39.07 C 42.82 39.44, 45.37 42.59, 45.00 46.10 C 44.58 50.15, 44.15 54.19, 43.73 58.24 C 43.36 61.75, 40.21 64.30, 36.69 63.93 C 36.69 63.93, 36.69 63.93, 36.69 63.93 C 33.18 63.56, 30.63 60.41, 31.00 56.90 C 31.42 52.85, 31.85 48.81, 32.27 44.76 Z",
    rightPath:
      "M 55.00 46.10 C 54.63 42.59, 57.18 39.44, 60.69 39.07 C 60.69 39.07, 60.69 39.07, 60.69 39.07 C 64.21 38.70, 67.36 41.25, 67.73 44.76 C 68.15 48.81, 68.58 52.85, 69.00 56.90 C 69.37 60.41, 66.82 63.56, 63.31 63.93 C 63.31 63.93, 63.31 63.93, 63.31 63.93 C 59.79 64.30, 56.64 61.75, 56.27 58.24 C 55.85 54.19, 55.42 50.15, 55.00 46.10 Z",
  },
  wink: {
    leftPath:
      "M 32.80 46.70 C 32.80 43.55, 35.35 41.00, 38.50 41.00 C 38.50 41.00, 38.50 41.00, 38.50 41.00 C 41.65 41.00, 44.20 43.55, 44.20 46.70 C 44.20 50.90, 44.20 55.10, 44.20 59.30 C 44.20 62.45, 41.65 65.00, 38.50 65.00 C 38.50 65.00, 38.50 65.00, 38.50 65.00 C 35.35 65.00, 32.80 62.45, 32.80 59.30 C 32.80 55.10, 32.80 50.90, 32.80 46.70 Z",
    rightPath:
      "M 52.38 56.46 C 51.81 55.44, 51.89 54.19, 52.57 53.24 C 56.96 47.16, 66.04 47.16, 70.43 53.24 C 71.11 54.19, 71.19 55.44, 70.62 56.46 C 70.19 57.24, 69.44 57.78, 68.56 57.95 C 67.42 58.17, 66.25 57.70, 65.57 56.76 C 63.57 53.99, 59.43 53.99, 57.43 56.76 C 56.75 57.70, 55.58 58.17, 54.44 57.95 C 53.56 57.78, 52.81 57.24, 52.38 56.46 Z",
  },
  focused: {
    leftPath:
      "M 33.61 49.29 C 34.20 46.25, 37.14 44.27, 40.18 44.86 C 40.18 44.86, 40.18 44.86, 40.18 44.86 C 43.22 45.45, 45.20 48.39, 44.61 51.43 C 44.20 53.52, 43.79 55.62, 43.39 57.71 C 42.80 60.75, 39.86 62.73, 36.82 62.14 C 36.82 62.14, 36.82 62.14, 36.82 62.14 C 33.78 61.55, 31.80 58.61, 32.39 55.57 C 32.80 53.48, 33.21 51.38, 33.61 49.29 Z",
    rightPath:
      "M 55.39 51.43 C 54.80 48.39, 56.78 45.45, 59.82 44.86 C 59.82 44.86, 59.82 44.86, 59.82 44.86 C 62.86 44.27, 65.80 46.25, 66.39 49.29 C 66.79 51.38, 67.20 53.48, 67.61 55.57 C 68.20 58.61, 66.22 61.55, 63.18 62.14 C 63.18 62.14, 63.18 62.14, 63.18 62.14 C 60.14 62.73, 57.20 60.75, 56.61 57.71 C 56.21 55.62, 55.80 53.52, 55.39 51.43 Z",
  },
  confused: {
    leftPath:
      "M 29.30 51.50 C 29.30 46.97, 32.97 43.30, 37.50 43.30 C 37.50 43.30, 37.50 43.30, 37.50 43.30 C 42.03 43.30, 45.70 46.97, 45.70 51.50 C 45.70 51.50, 45.70 51.50, 45.70 51.50 C 45.70 56.03, 42.03 59.70, 37.50 59.70 C 37.50 59.70, 37.50 59.70, 37.50 59.70 C 32.97 59.70, 29.30 56.03, 29.30 51.50 C 29.30 51.50, 29.30 51.50, 29.30 51.50 Z",
    rightPath:
      "M 57.40 53.50 C 57.40 50.68, 59.68 48.40, 62.50 48.40 C 62.50 48.40, 62.50 48.40, 62.50 48.40 C 65.32 48.40, 67.60 50.68, 67.60 53.50 C 67.60 53.50, 67.60 53.50, 67.60 53.50 C 67.60 56.32, 65.32 58.60, 62.50 58.60 C 62.50 58.60, 62.50 58.60, 62.50 58.60 C 59.68 58.60, 57.40 56.32, 57.40 53.50 C 57.40 53.50, 57.40 53.50, 57.40 53.50 Z",
  },
  surprised: {
    leftPath:
      "M 31.90 45.00 C 31.90 41.35, 34.85 38.40, 38.50 38.40 C 38.50 38.40, 38.50 38.40, 38.50 38.40 C 42.15 38.40, 45.10 41.35, 45.10 45.00 C 45.10 49.33, 45.10 53.67, 45.10 58.00 C 45.10 61.65, 42.15 64.60, 38.50 64.60 C 38.50 64.60, 38.50 64.60, 38.50 64.60 C 34.85 64.60, 31.90 61.65, 31.90 58.00 C 31.90 53.67, 31.90 49.33, 31.90 45.00 Z",
    rightPath:
      "M 54.90 45.00 C 54.90 41.35, 57.85 38.40, 61.50 38.40 C 61.50 38.40, 61.50 38.40, 61.50 38.40 C 65.15 38.40, 68.10 41.35, 68.10 45.00 C 68.10 49.33, 68.10 53.67, 68.10 58.00 C 68.10 61.65, 65.15 64.60, 61.50 64.60 C 61.50 64.60, 61.50 64.60, 61.50 64.60 C 57.85 64.60, 54.90 61.65, 54.90 58.00 C 54.90 53.67, 54.90 49.33, 54.90 45.00 Z",
  },
  angry: {
    leftPath:
      "M 31.12 48.44 C 30.05 46.51, 30.75 44.08, 32.68 43.00 C 32.68 43.00, 32.68 43.00, 32.68 43.00 C 34.61 41.93, 37.05 42.63, 38.12 44.56 C 40.71 49.23, 43.29 53.89, 45.88 58.56 C 46.95 60.49, 46.25 62.92, 44.32 64.00 C 44.32 64.00, 44.32 64.00, 44.32 64.00 C 42.39 65.07, 39.95 64.37, 38.88 62.44 C 36.29 57.77, 33.71 53.11, 31.12 48.44 Z",
    rightPath:
      "M 61.88 44.56 C 62.95 42.63, 65.39 41.93, 67.32 43.00 C 67.32 43.00, 67.32 43.00, 67.32 43.00 C 69.25 44.08, 69.95 46.51, 68.88 48.44 C 66.29 53.11, 63.71 57.77, 61.12 62.44 C 60.05 64.37, 57.61 65.07, 55.68 64.00 C 55.68 64.00, 55.68 64.00, 55.68 64.00 C 53.75 62.92, 53.05 60.49, 54.12 58.56 C 56.71 53.89, 59.29 49.23, 61.88 44.56 Z",
  },
  sleepy: {
    leftPath:
      "M 32.00 58.00 C 32.00 56.21, 33.46 54.75, 35.25 54.75 C 37.42 54.75, 39.58 54.75, 41.75 54.75 C 43.54 54.75, 45.00 56.21, 45.00 58.00 C 45.00 58.00, 45.00 58.00, 45.00 58.00 C 45.00 59.79, 43.54 61.25, 41.75 61.25 C 39.58 61.25, 37.42 61.25, 35.25 61.25 C 33.46 61.25, 32.00 59.79, 32.00 58.00 C 32.00 58.00, 32.00 58.00, 32.00 58.00 Z",
    rightPath:
      "M 55.00 58.00 C 55.00 56.21, 56.46 54.75, 58.25 54.75 C 60.42 54.75, 62.58 54.75, 64.75 54.75 C 66.54 54.75, 68.00 56.21, 68.00 58.00 C 68.00 58.00, 68.00 58.00, 68.00 58.00 C 68.00 59.79, 66.54 61.25, 64.75 61.25 C 62.58 61.25, 60.42 61.25, 58.25 61.25 C 56.46 61.25, 55.00 59.79, 55.00 58.00 C 55.00 58.00, 55.00 58.00, 55.00 58.00 Z",
  },
};

interface EyeGroupMotionSpec {
  animate: {
    x: number | number[];
    y: number | number[];
    scale: number | number[];
    scaleY: number | number[];
  };
  transition: Record<string, unknown>;
}

const IDLE_EYE_TIMES = [0, 0.14, 0.21, 0.4, 0.47, 0.66, 0.72, 0.85, 0.92, 1];
const CONFUSED_EYE_TIMES = [0, 0.16, 0.48, 0.62, 0.86, 1];
const ANGRY_EYE_TIMES = [0, 0.14, 0.21, 0.42, 0.5, 0.72, 0.84, 1];

const EYE_GROUP_MOTION: Record<AvatarExpression, EyeGroupMotionSpec> = {
  idle: {
    animate: {
      x: [0, 0, 6.2, 6.2, -6.2, -6.2, -3.5, -3.5, 0, 0],
      y: [0, 0, -2.2, -2.2, 1.8, 1.8, -2.4, -2.4, 0, 0],
      scale: 1,
      scaleY: 1,
    },
    transition: {
      x: loopAxis(8.4, IDLE_EYE_TIMES),
      y: loopAxis(8.4, IDLE_EYE_TIMES),
      scale: settleAxis(0.26),
      scaleY: settleAxis(0.26),
    },
  },
  happy: {
    animate: {
      x: 0,
      y: [0.5, -2.5, 0.5],
      scale: [0.98, 1.06, 0.98],
      scaleY: 1,
    },
    transition: {
      x: settleAxis(0.26),
      y: loopAxis(1.9),
      scale: loopAxis(1.9),
      scaleY: settleAxis(0.26),
    },
  },
  excited: {
    animate: {
      x: 0,
      y: [0, -2.8, 0.4, -1.8, 0],
      scale: [1, 1.1, 0.98, 1.07, 1],
      scaleY: 1,
    },
    transition: {
      x: settleAxis(0.24),
      y: loopAxis(1.45),
      scale: loopAxis(1.45),
      scaleY: settleAxis(0.24),
    },
  },
  wink: {
    animate: { x: [0, 2.2, 0], y: 0, scale: 1, scaleY: 1 },
    transition: {
      x: loopAxis(3.6),
      y: settleAxis(0.26),
      scale: settleAxis(0.26),
      scaleY: settleAxis(0.26),
    },
  },
  focused: {
    animate: { x: [-5.5, 5.5, -5.5], y: 0, scale: 1, scaleY: 1 },
    transition: {
      x: loopAxis(4.8),
      y: settleAxis(0.26),
      scale: settleAxis(0.26),
      scaleY: settleAxis(0.26),
    },
  },
  confused: {
    animate: {
      x: [0, 5.2, 5.2, -3.6, -3.6, 0],
      y: [0, -1.2, -1.2, 0.5, 0.5, 0],
      scale: 1,
      scaleY: 1,
    },
    transition: {
      x: loopAxis(5.4, CONFUSED_EYE_TIMES),
      y: loopAxis(5.4, CONFUSED_EYE_TIMES),
      scale: settleAxis(0.26),
      scaleY: settleAxis(0.26),
    },
  },
  surprised: {
    animate: {
      x: 0,
      y: [0, -2.6, -0.5, -1.6, 0],
      scale: [1, 1.12, 1.02, 1.07, 1],
      scaleY: 1,
    },
    transition: {
      x: settleAxis(0.26),
      y: loopAxis(1.2),
      scale: loopAxis(1.2),
      scaleY: settleAxis(0.26),
    },
  },
  angry: {
    animate: {
      x: [0, 0, -4.4, -4.4, 4.4, 4.4, 0, 0],
      y: [1.0, 1.4, 0.4, 1.2, 0.4, 1.2, 1.0, 1.0],
      scale: [1, 1.03, 1.04, 1.03, 1.04, 1.03, 1, 1],
      scaleY: 1,
    },
    transition: {
      x: loopAxis(5.4, ANGRY_EYE_TIMES),
      y: loopAxis(5.4, ANGRY_EYE_TIMES),
      scale: loopAxis(5.4, ANGRY_EYE_TIMES),
      scaleY: settleAxis(0.26),
    },
  },
  sleepy: {
    animate: { x: 0, y: [0, 2.8, 0], scale: 1, scaleY: [1, 0.72, 1] },
    transition: {
      x: settleAxis(0.9, EASE_SLEEPY),
      y: loopAxis(4.6),
      scale: settleAxis(0.9, EASE_SLEEPY),
      scaleY: loopAxis(4.6),
    },
  },
  loading: {
    animate: { x: 0, y: 0, scale: 1, scaleY: 1 },
    transition: settleAxis(0.22),
  },
};

interface BlinkProfile {
  keyframes: {
    scaleY: number[];
    scaleX: number[];
    y: number[];
  };
  options: {
    duration: number;
    times: number[];
    ease: readonly [number, number, number, number];
  };
  canDouble: boolean;
}

function getBlinkProfile(
  expression: FacialExpression,
  side: "left" | "right",
): BlinkProfile {
  if (expression === "sleepy") {
    return {
      keyframes: {
        scaleY: [1, 0.14, 0.14, 1],
        scaleX: [1, 1.07, 1.07, 1],
        y: [0, 0.5, 0.5, 0],
      },
      options: { duration: 0.34, times: [0, 0.38, 0.56, 1], ease: EASE_NOD },
      canDouble: false,
    };
  }

  if (expression === "happy") {
    return {
      keyframes: {
        scaleY: [1, 0.68, 0.68, 1.06, 1],
        scaleX: [1, 1.07, 1.07, 0.98, 1],
        y: [0, -0.4, -0.4, 0, 0],
      },
      options: {
        duration: 0.21,
        times: [0, 0.34, 0.5, 0.82, 1],
        ease: EASE_OUT,
      },
      canDouble: true,
    };
  }

  if (expression === "wink" && side === "right") {
    return {
      keyframes: {
        scaleY: [1, 0.72, 0.72, 1.04, 1],
        scaleX: [1, 1.06, 1.06, 0.98, 1],
        y: [0, -0.3, -0.3, 0, 0],
      },
      options: {
        duration: 0.17,
        times: [0, 0.32, 0.5, 0.82, 1],
        ease: EASE_OUT,
      },
      canDouble: true,
    };
  }

  return {
    keyframes: {
      scaleY: [1, 0.08, 0.08, 1.05, 1],
      scaleX: [1, 1.1, 1.1, 0.97, 1],
      y: [0, 0.6, 0.6, -0.2, 0],
    },
    options: { duration: 0.17, times: [0, 0.32, 0.5, 0.82, 1], ease: EASE_OUT },
    canDouble: true,
  };
}

type Mat3 = [
  [number, number, number],
  [number, number, number],
  [number, number, number],
];

function mulMat3(a: Mat3, b: Mat3): Mat3 {
  return [
    [
      a[0][0] * b[0][0] + a[0][1] * b[1][0] + a[0][2] * b[2][0],
      a[0][0] * b[0][1] + a[0][1] * b[1][1] + a[0][2] * b[2][1],
      a[0][0] * b[0][2] + a[0][1] * b[1][2] + a[0][2] * b[2][2],
    ],
    [
      a[1][0] * b[0][0] + a[1][1] * b[1][0] + a[1][2] * b[2][0],
      a[1][0] * b[0][1] + a[1][1] * b[1][1] + a[1][2] * b[2][1],
      a[1][0] * b[0][2] + a[1][1] * b[1][2] + a[1][2] * b[2][2],
    ],
    [
      a[2][0] * b[0][0] + a[2][1] * b[1][0] + a[2][2] * b[2][0],
      a[2][0] * b[0][1] + a[2][1] * b[1][1] + a[2][2] * b[2][1],
      a[2][0] * b[0][2] + a[2][1] * b[1][2] + a[2][2] * b[2][2],
    ],
  ];
}

function rotX3(rad: number): Mat3 {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return [
    [1, 0, 0],
    [0, c, -s],
    [0, s, c],
  ];
}

function rotY3(rad: number): Mat3 {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return [
    [c, 0, s],
    [0, 1, 0],
    [-s, 0, c],
  ];
}

function rotZ3(rad: number): Mat3 {
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  return [
    [c, -s, 0],
    [s, c, 0],
    [0, 0, 1],
  ];
}

/** Projects a 2D facial element centered at (pathCx, pathCy) onto a shape's 3D surface. */
function computeSurfaceProjection(
  profile: BotSurfaceProfile,
  lonDeg: number,
  latDeg: number,
  pathCx: number,
  pathCy: number,
  nx: number,
  ny: number,
  baseScale: number,
): { transform: string; opacity: string } {
  const yaw = (profile.yaw0 + nx * profile.maxYaw) * DEG_TO_RAD;
  const pitch = (profile.pitch0 - ny * profile.maxPitch) * DEG_TO_RAD;
  const roll = profile.roll0 * DEG_TO_RAD;

  const mLocal = mulMat3(
    rotY3(lonDeg * DEG_TO_RAD),
    rotX3(-latDeg * DEG_TO_RAD),
  );
  const mFace = mulMat3(rotY3(yaw), mulMat3(rotX3(pitch), rotZ3(roll)));
  const m = mulMat3(mFace, mLocal);

  const px = m[0][2];
  const py = m[1][2];
  const pz = m[2][2];

  const upAmount = Math.max(0, -py);
  const taperMul = Math.max(0.45, 1 - profile.topTaper * upAmount);
  const rxEff = profile.rx * taperMul;
  const ryEff = profile.ry;

  const r2 = Math.min(1, px * px + py * py);
  const curveBlend =
    1 - profile.flatness + profile.flatness * Math.min(1, r2 * 1.18);

  const mPlane = mulMat3(
    rotY3(profile.yaw0 * profile.flatness * DEG_TO_RAD),
    rotZ3(roll),
  );

  const persp = 1 - curveBlend * 0.12 + curveBlend * 0.14 * Math.max(0, pz);
  const sc = baseScale * persp;

  const a = (mPlane[0][0] * (1 - curveBlend) + m[0][0] * curveBlend) * sc;
  const b = (mPlane[1][0] * (1 - curveBlend) + m[1][0] * curveBlend) * sc;
  const c = (mPlane[0][1] * (1 - curveBlend) + m[0][1] * curveBlend) * sc;
  const d = (mPlane[1][1] * (1 - curveBlend) + m[1][1] * curveBlend) * sc;

  const sx = profile.centerX + rxEff * px;
  const sy = profile.centerY + ryEff * py;
  const tx = sx - (a * pathCx + c * pathCy);
  const ty = sy - (b * pathCx + d * pathCy);
  const opacity = Math.max(0, Math.min(1, (pz + 0.08) / 0.18));

  return {
    transform: `matrix(${a.toFixed(4)} ${b.toFixed(4)} ${c.toFixed(4)} ${d.toFixed(4)} ${tx.toFixed(3)} ${ty.toFixed(3)})`,
    opacity: opacity.toFixed(3),
  };
}

function stopControls(controls: AnimationPlaybackControls[]) {
  for (const control of controls) {
    control.stop();
  }
  controls.length = 0;
}

/** Tracks pointer proximity with rAF coalescing and cached bounds to avoid per-pixel layout reads. */
function useGazeTracking({
  enabled,
  size,
  targetRef,
  gazeRawNormX,
  gazeRawNormY,
  gazeRawBodyX,
  gazeRawBodyY,
  gazeRawBodyRotate,
}: {
  enabled: boolean;
  size: number;
  targetRef: RefObject<HTMLDivElement | null>;
  gazeRawNormX: MotionValue<number>;
  gazeRawNormY: MotionValue<number>;
  gazeRawBodyX: MotionValue<number>;
  gazeRawBodyY: MotionValue<number>;
  gazeRawBodyRotate: MotionValue<number>;
}) {
  useEffect(() => {
    let isGazeActive = false;

    const resetGaze = (force = false) => {
      if (!force && !isGazeActive) return;
      isGazeActive = false;
      gazeRawNormX.set(0);
      gazeRawNormY.set(0);
      gazeRawBodyX.set(0);
      gazeRawBodyY.set(0);
      gazeRawBodyRotate.set(0);
    };

    if (!enabled) {
      resetGaze(true);
      return;
    }

    let idleResetTimer: number | null = null;
    let rafId: number | null = null;
    let pendingPointer: { x: number; y: number } | null = null;
    let cachedCenter: { cx: number; cy: number } | null = null;
    const proximityRadius = Math.max(size * 0.85, 130);

    const invalidateCenter = () => {
      cachedCenter = null;
    };

    const scheduleReset = () => {
      if (idleResetTimer !== null) {
        window.clearTimeout(idleResetTimer);
      }
      idleResetTimer = window.setTimeout(() => {
        idleResetTimer = null;
        resetGaze();
      }, 1500);
    };

    const processPointer = () => {
      rafId = null;
      const pointer = pendingPointer;
      if (!pointer) return;
      pendingPointer = null;

      if (!cachedCenter) {
        const wrapEl = targetRef.current;
        if (!wrapEl) return;
        const rect = wrapEl.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        cachedCenter = {
          cx: rect.left + rect.width / 2,
          cy: rect.top + rect.height / 2,
        };
      }

      const dx = pointer.x - cachedCenter.cx;
      const dy = pointer.y - cachedCenter.cy;
      const dist = Math.hypot(dx, dy);

      if (dist > proximityRadius) {
        if (idleResetTimer !== null) {
          window.clearTimeout(idleResetTimer);
          idleResetTimer = null;
        }
        resetGaze();
        return;
      }

      const nx = dx / proximityRadius;
      const ny = dy / proximityRadius;

      isGazeActive = true;
      gazeRawNormX.set(nx);
      gazeRawNormY.set(ny);
      gazeRawBodyX.set(nx * 2.4);
      gazeRawBodyY.set(ny * 1.7);
      gazeRawBodyRotate.set(nx * 2.4);

      scheduleReset();
    };

    const handleGlobalPointer = (e: PointerEvent) => {
      pendingPointer = { x: e.clientX, y: e.clientY };
      if (rafId === null) {
        rafId = window.requestAnimationFrame(processPointer);
      }
    };

    const handleTouchEnd = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        scheduleReset();
      }
    };

    const handleLeaveOrBlur = () => {
      pendingPointer = null;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      resetGaze();
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" && targetRef.current
        ? new ResizeObserver(invalidateCenter)
        : null;
    if (resizeObserver && targetRef.current) {
      resizeObserver.observe(targetRef.current);
    }

    window.addEventListener("pointerdown", handleGlobalPointer, {
      passive: true,
    });
    window.addEventListener("pointermove", handleGlobalPointer, {
      passive: true,
    });
    window.addEventListener("pointerup", handleTouchEnd, { passive: true });
    window.addEventListener("pointercancel", handleTouchEnd, { passive: true });
    window.addEventListener("scroll", invalidateCenter, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", invalidateCenter, { passive: true });
    document.addEventListener("mouseleave", handleLeaveOrBlur);
    window.addEventListener("blur", handleLeaveOrBlur);

    return () => {
      if (idleResetTimer !== null) {
        window.clearTimeout(idleResetTimer);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      resizeObserver?.disconnect();
      window.removeEventListener("pointerdown", handleGlobalPointer);
      window.removeEventListener("pointermove", handleGlobalPointer);
      window.removeEventListener("pointerup", handleTouchEnd);
      window.removeEventListener("pointercancel", handleTouchEnd);
      window.removeEventListener("scroll", invalidateCenter, true);
      window.removeEventListener("resize", invalidateCenter);
      document.removeEventListener("mouseleave", handleLeaveOrBlur);
      window.removeEventListener("blur", handleLeaveOrBlur);
      resetGaze(true);
    };
  }, [
    enabled,
    size,
    targetRef,
    gazeRawNormX,
    gazeRawNormY,
    gazeRawBodyX,
    gazeRawBodyY,
    gazeRawBodyRotate,
  ]);
}

/** Projects gaze + idle eye motion directly onto SVG group transforms without React re-renders. */
function useSurfaceProjection({
  shapeDef,
  eyeScale,
  effectiveExpression,
  shouldReduceMotion,
  sphereNormX,
  sphereNormY,
  idleSphereX,
  idleSphereY,
  leftSphereRef,
  rightSphereRef,
}: {
  shapeDef: BotShapeDefinition;
  eyeScale: number;
  effectiveExpression: AvatarExpression;
  shouldReduceMotion: boolean;
  sphereNormX: MotionValue<number>;
  sphereNormY: MotionValue<number>;
  idleSphereX: MotionValue<number>;
  idleSphereY: MotionValue<number>;
  leftSphereRef: RefObject<SVGGElement | null>;
  rightSphereRef: RefObject<SVGGElement | null>;
}) {
  useEffect(() => {
    if (shouldReduceMotion) {
      idleSphereX.set(0);
      idleSphereY.set(0);
      return;
    }

    const motionSpec = EYE_GROUP_MOTION[effectiveExpression];
    const tx = motionSpec.transition.x as Record<string, unknown> | undefined;
    const ty = motionSpec.transition.y as Record<string, unknown> | undefined;

    const ctrlX = animate(
      idleSphereX,
      motionSpec.animate.x as number | number[],
      (tx ?? motionSpec.transition) as never,
    );
    const ctrlY = animate(
      idleSphereY,
      motionSpec.animate.y as number | number[],
      (ty ?? motionSpec.transition) as never,
    );

    return () => {
      ctrlX.stop();
      ctrlY.stop();
    };
  }, [effectiveExpression, shouldReduceMotion, idleSphereX, idleSphereY]);

  useEffect(() => {
    // Re-apply when toggling between loading and facial eyes so freshly mounted eye refs receive transforms.
    void effectiveExpression;
    const surface = shapeDef.surface;

    const applySurface = () => {
      const gx = shouldReduceMotion ? 0 : sphereNormX.get();
      const gy = shouldReduceMotion ? 0 : sphereNormY.get();
      const ix = shouldReduceMotion ? 0 : idleSphereX.get();
      const iy = shouldReduceMotion ? 0 : idleSphereY.get();

      const nx = Math.max(-1, Math.min(1, gx + ix / 13.5));
      const ny = Math.max(-1, Math.min(1, gy + iy / 11));

      const leftProj = computeSurfaceProjection(
        surface,
        -surface.eyeLonDeg,
        surface.eyeLatDeg,
        38.5,
        53,
        nx,
        ny,
        eyeScale,
      );
      const rightProj = computeSurfaceProjection(
        surface,
        surface.eyeLonDeg,
        surface.eyeLatDeg,
        61.5,
        53,
        nx,
        ny,
        eyeScale,
      );

      if (leftSphereRef.current) {
        leftSphereRef.current.setAttribute("transform", leftProj.transform);
        leftSphereRef.current.setAttribute("opacity", leftProj.opacity);
      }
      if (rightSphereRef.current) {
        rightSphereRef.current.setAttribute("transform", rightProj.transform);
        rightSphereRef.current.setAttribute("opacity", rightProj.opacity);
      }
    };

    applySurface();
    const unsubs = [
      sphereNormX.on("change", applySurface),
      sphereNormY.on("change", applySurface),
      idleSphereX.on("change", applySurface),
      idleSphereY.on("change", applySurface),
    ];

    return () => {
      for (const unsub of unsubs) {
        unsub();
      }
    };
  }, [
    shapeDef,
    shouldReduceMotion,
    eyeScale,
    effectiveExpression,
    sphereNormX,
    sphereNormY,
    idleSphereX,
    idleSphereY,
    leftSphereRef,
    rightSphereRef,
  ]);
}

/** Schedules organic randomized single/double blinks over the active facial expression. */
function useAutoBlink({
  effectiveExpression,
  shouldReduceMotion,
  isNoddingRef,
  blinkControlsRef,
  leftBlinkRef,
  rightBlinkRef,
}: {
  effectiveExpression: AvatarExpression;
  shouldReduceMotion: boolean;
  isNoddingRef: RefObject<boolean>;
  blinkControlsRef: RefObject<AnimationPlaybackControls[]>;
  leftBlinkRef: RefObject<SVGGElement | null>;
  rightBlinkRef: RefObject<SVGGElement | null>;
}) {
  useEffect(() => {
    const controls = blinkControlsRef.current;
    stopControls(controls);

    const resetEye = (el: SVGGElement | null) => {
      if (!el?.isConnected) return;
      animate(el, { scaleX: 1, scaleY: 1, y: 0 }, { duration: 0.08 });
    };

    if (shouldReduceMotion || effectiveExpression === "loading") {
      resetEye(leftBlinkRef.current);
      resetEye(rightBlinkRef.current);
      return;
    }

    let cancelled = false;
    let mainTimer: number | null = null;
    let secondBlinkTimer: number | null = null;

    const triggerSingleBlink = () => {
      if (cancelled || isNoddingRef.current) return;
      stopControls(controls);

      const targets: Array<{ side: "left" | "right"; el: SVGGElement | null }> =
        [
          { side: "left", el: leftBlinkRef.current },
          { side: "right", el: rightBlinkRef.current },
        ];

      for (const { side, el } of targets) {
        if (!el) continue;
        const profile = getBlinkProfile(effectiveExpression, side);
        controls.push(animate(el, profile.keyframes, profile.options));
      }
    };

    const scheduleNext = (isFirst: boolean) => {
      if (cancelled) return;
      const isSleepy = effectiveExpression === "sleepy";
      const delayMs = isFirst
        ? isSleepy
          ? 1250 + Math.random() * 900
          : 700 + Math.random() * 650
        : isSleepy
          ? 2400 + Math.random() * 1900
          : 1900 + Math.random() * 2300;

      mainTimer = window.setTimeout(() => {
        if (cancelled) return;
        triggerSingleBlink();

        const leftProfile = getBlinkProfile(effectiveExpression, "left");
        const shouldDoubleBlink = leftProfile.canDouble && Math.random() < 0.28;

        if (shouldDoubleBlink) {
          const secondDelayMs =
            Math.round(leftProfile.options.duration * 1000) + 90;
          secondBlinkTimer = window.setTimeout(() => {
            if (cancelled) return;
            triggerSingleBlink();
            scheduleNext(false);
          }, secondDelayMs);
        } else {
          scheduleNext(false);
        }
      }, delayMs);
    };

    scheduleNext(true);

    return () => {
      cancelled = true;
      if (mainTimer !== null) window.clearTimeout(mainTimer);
      if (secondBlinkTimer !== null) window.clearTimeout(secondBlinkTimer);
      stopControls(controls);
      resetEye(leftBlinkRef.current);
      resetEye(rightBlinkRef.current);
    };
  }, [
    effectiveExpression,
    shouldReduceMotion,
    isNoddingRef,
    blinkControlsRef,
    leftBlinkRef,
    rightBlinkRef,
  ]);
}

/** Runs periodic doze-off -> startle awake -> settle episodes when expression is "sleepy". */
function useSleepyNod({
  enabled,
  reactionRef,
  setReaction,
  isNoddingRef,
  nodControlsRef,
  tapWrapRef,
  eyesReactRef,
  leftBlinkRef,
  rightBlinkRef,
}: {
  enabled: boolean;
  reactionRef: RefObject<AvatarReaction>;
  setReaction: (next: AvatarReaction) => void;
  isNoddingRef: RefObject<boolean>;
  nodControlsRef: RefObject<AnimationPlaybackControls[]>;
  tapWrapRef: RefObject<HTMLDivElement | null>;
  eyesReactRef: RefObject<SVGGElement | null>;
  leftBlinkRef: RefObject<SVGGElement | null>;
  rightBlinkRef: RefObject<SVGGElement | null>;
}) {
  const nodDirRef = useRef(1);

  useEffect(() => {
    const resetNodTransforms = () => {
      const wrapEl = tapWrapRef.current;
      const eyesEl = eyesReactRef.current;
      const leftEl = leftBlinkRef.current;
      const rightEl = rightBlinkRef.current;

      if (wrapEl?.isConnected) {
        animate(
          wrapEl,
          { x: 0, y: 0, rotate: 0, scaleX: 1, scaleY: 1 },
          { duration: 0.28 },
        );
      }
      if (eyesEl?.isConnected) {
        animate(eyesEl, { x: 0, y: 0 }, { duration: 0.24 });
      }
      if (leftEl?.isConnected) {
        animate(leftEl, { scaleX: 1, scaleY: 1, y: 0 }, { duration: 0.16 });
      }
      if (rightEl?.isConnected) {
        animate(rightEl, { scaleX: 1, scaleY: 1, y: 0 }, { duration: 0.16 });
      }
    };

    if (!enabled) {
      isNoddingRef.current = false;
      stopControls(nodControlsRef.current);
      return;
    }

    let cancelled = false;
    const timers: number[] = [];

    const after = (ms: number, fn: () => void) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    };

    const runEpisode = () => {
      if (cancelled) return;
      isNoddingRef.current = true;
      stopControls(nodControlsRef.current);

      nodDirRef.current *= -1;
      const dir = nodDirRef.current;
      const snoozeHoldMs = 1350 + Math.random() * 1050;
      const wrapEl = tapWrapRef.current;
      const eyesEl = eyesReactRef.current;
      const leftEl = leftBlinkRef.current;
      const rightEl = rightBlinkRef.current;

      // 1. Slow nod off (head and eyes droop heavily, eyelids close)
      if (wrapEl) {
        nodControlsRef.current.push(
          animate(
            wrapEl,
            {
              y: [0, 5.5, 7.2],
              rotate: [0, 3.8 * dir, 5.0 * dir],
              scaleX: [1, 1.03, 1.045],
              scaleY: [1, 0.955, 0.94],
            },
            { duration: 1.05, times: [0, 0.55, 1], ease: EASE_NOD },
          ),
        );
      }

      if (eyesEl) {
        nodControlsRef.current.push(
          animate(eyesEl, { y: [0, 3.2] }, { duration: 1.0, ease: EASE_NOD }),
        );
      }

      for (const eyeEl of [leftEl, rightEl]) {
        if (!eyeEl) continue;
        nodControlsRef.current.push(
          animate(
            eyeEl,
            { scaleY: [1, 0.12], scaleX: [1, 1.08], y: [0, 0.6] },
            { duration: 0.85, ease: EASE_NOD },
          ),
        );
      }

      // 2. Brief startle awake after dozing
      after(1050 + snoozeHoldMs, () => {
        stopControls(nodControlsRef.current);
        setReaction("nod-waking");

        if (wrapEl) {
          nodControlsRef.current.push(
            animate(
              wrapEl,
              {
                y: [7.2, -7.0, 1.2, -1.8, 0],
                rotate: [5.0 * dir, -3.2 * dir, 1.2 * dir, -0.4 * dir, 0],
                scaleX: [1.045, 0.95, 1.02, 0.99, 1],
                scaleY: [0.94, 1.06, 0.985, 1.01, 1],
              },
              {
                duration: 0.54,
                times: [0, 0.26, 0.56, 0.8, 1],
                ease: EASE_OUT,
              },
            ),
          );
        }

        if (eyesEl) {
          nodControlsRef.current.push(
            animate(
              eyesEl,
              { y: [3.2, -3.2, 0] },
              { duration: 0.44, times: [0, 0.38, 1], ease: EASE_OUT },
            ),
          );
        }

        for (const eyeEl of [leftEl, rightEl]) {
          if (!eyeEl) continue;
          nodControlsRef.current.push(
            animate(
              eyeEl,
              {
                scaleY: [0.12, 1.08, 1],
                scaleX: [1.08, 0.97, 1],
                y: [0.6, 0, 0],
              },
              { duration: 0.24, times: [0, 0.6, 1], ease: EASE_OUT },
            ),
          );
        }

        // 3. Settle smoothly back into sleepy state
        after(780, () => {
          setReaction("none");
          if (wrapEl?.isConnected) {
            nodControlsRef.current.push(
              animate(
                wrapEl,
                { y: [0, 2.2, 0], scaleY: [1, 0.985, 1] },
                { duration: 0.95, ease: EASE_SLEEPY },
              ),
            );
          }
          after(950, () => {
            isNoddingRef.current = false;
            scheduleEpisode(false);
          });
        });
      });
    };

    const scheduleEpisode = (isFirst: boolean) => {
      const waitMs = isFirst
        ? 2600 + Math.random() * 2200
        : 5500 + Math.random() * 8500;
      after(waitMs, runEpisode);
    };

    scheduleEpisode(true);

    return () => {
      cancelled = true;
      for (const id of timers) {
        window.clearTimeout(id);
      }
      isNoddingRef.current = false;
      stopControls(nodControlsRef.current);
      if (
        reactionRef.current === "none" ||
        reactionRef.current === "nod-waking"
      ) {
        resetNodTransforms();
      }
    };
  }, [
    enabled,
    reactionRef,
    setReaction,
    isNoddingRef,
    nodControlsRef,
    tapWrapRef,
    eyesReactRef,
    leftBlinkRef,
    rightBlinkRef,
  ]);
}

export interface BotAvatarProps {
  expression?: AvatarExpression;
  shape?: BotAvatarShape;
  bodyColor?: string;
  eyeColor?: string;
  size?: number;
  interactive?: boolean;
  interactivePadding?: number;
  tightHitbox?: boolean;
  trackGaze?: boolean;
  enableVibration?: boolean;
  onHaptic?: (pattern: number | number[]) => void;
  onTap?: () => void;
  ariaLabel?: string;
  className?: string;
  buttonClassName?: string;
}

export const BotAvatar: FC<BotAvatarProps> = ({
  expression = "idle",
  shape = DEFAULT_BOT_SHAPE,
  bodyColor = DEFAULT_BOT_BODY_COLOR,
  eyeColor = BOT_EYE_COLOR,
  size = 180,
  interactive = true,
  interactivePadding = 16,
  tightHitbox = false,
  trackGaze = true,
  enableVibration = true,
  onHaptic,
  onTap,
  ariaLabel = "Interactive bot avatar",
  className = "",
  buttonClassName = "",
}) => {
  const emitHaptic = (pattern: number | number[]) => {
    if (onHaptic) {
      onHaptic(pattern);
      return;
    }
    if (!enableVibration) return;
    try {
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate(pattern);
      }
    } catch {
      // Ignore vibration errors in restricted browsers
    }
  };

  const shapeDef =
    BOT_AVATAR_SHAPES.find((item) => item.id === shape) ?? BOT_AVATAR_SHAPES[0];
  const eyeScale = shapeDef.eyeScale ?? 1;
  const eyeTilt = shapeDef.eyeTilt ?? 0;
  const loadingTransform = `translate(${50 + shapeDef.eyeOffset.x} ${51 + shapeDef.eyeOffset.y}) rotate(${eyeTilt}) scale(${eyeScale}) translate(-50 -51)`;
  const uid = useId().replace(/:/g, "");
  const clipId = `bot-shape-clip-${uid}`;

  const shouldReduceMotion = Boolean(useReducedMotion());

  const shapePopRef = useRef<HTMLDivElement>(null);
  const tapWrapRef = useRef<HTMLDivElement>(null);
  const eyesReactRef = useRef<SVGGElement>(null);
  const leftSphereRef = useRef<SVGGElement>(null);
  const rightSphereRef = useRef<SVGGElement>(null);
  const leftBlinkRef = useRef<SVGGElement>(null);
  const rightBlinkRef = useRef<SVGGElement>(null);

  const shapePopAnimRef = useRef<AnimationPlaybackControls | null>(null);
  const bodyAnimRef = useRef<AnimationPlaybackControls | null>(null);
  const eyesAnimRef = useRef<AnimationPlaybackControls | null>(null);
  const blinkControlsRef = useRef<AnimationPlaybackControls[]>([]);
  const nodControlsRef = useRef<AnimationPlaybackControls[]>([]);

  const reactionTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const tapTimestampsRef = useRef<number[]>([]);
  const holdOriginRef = useRef<{ x: number; y: number } | null>(null);
  const isNoddingRef = useRef(false);
  const isHoldingRef = useRef(false);
  const didLongPressRef = useRef(false);
  const tapDirRef = useRef(1);
  const mountedShapeIdRef = useRef(shapeDef.id);

  const [reaction, setReactionState] = useState<AvatarReaction>("none");
  const [prevExpression, setPrevExpression] = useState(expression);
  const reactionRef = useRef<AvatarReaction>(reaction);

  const setReaction = useCallback((next: AvatarReaction) => {
    reactionRef.current = next;
    setReactionState(next);
  }, []);

  if (expression !== prevExpression) {
    setPrevExpression(expression);
    if (reaction !== "none") {
      reactionRef.current = "none";
      setReactionState("none");
    }
  }

  const clearTimers = useCallback(() => {
    if (reactionTimerRef.current !== null) {
      window.clearTimeout(reactionTimerRef.current);
      reactionTimerRef.current = null;
    }
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  // Clear pending timers and gesture state whenever the controlled expression prop changes.
  useEffect(() => {
    void expression;
    clearTimers();
    isHoldingRef.current = false;
    didLongPressRef.current = false;
    isNoddingRef.current = false;
    tapTimestampsRef.current = [];
  }, [expression, clearTimers]);

  // Subtle pop-in when switching shapes without unmounting/remounting the SVG tree.
  useEffect(() => {
    if (mountedShapeIdRef.current === shapeDef.id) return;
    mountedShapeIdRef.current = shapeDef.id;
    if (shouldReduceMotion || !shapePopRef.current) return;

    shapePopAnimRef.current?.stop();
    shapePopAnimRef.current = animate(
      shapePopRef.current,
      { scale: [0.94, 1], opacity: [0.72, 1] },
      { duration: 0.22, ease: EASE_OUT },
    );
  }, [shapeDef.id, shouldReduceMotion]);

  useEffect(() => {
    return () => {
      clearTimers();
      shapePopAnimRef.current?.stop();
      bodyAnimRef.current?.stop();
      eyesAnimRef.current?.stop();
      stopControls(blinkControlsRef.current);
      stopControls(nodControlsRef.current);
    };
  }, [clearTimers]);

  const gazeRawNormX = useMotionValue(0);
  const gazeRawNormY = useMotionValue(0);
  const idleSphereX = useMotionValue(0);
  const idleSphereY = useMotionValue(0);
  const gazeRawBodyX = useMotionValue(0);
  const gazeRawBodyY = useMotionValue(0);
  const gazeRawBodyRotate = useMotionValue(0);

  const sphereNormX = useSpring(gazeRawNormX, { stiffness: 210, damping: 24 });
  const sphereNormY = useSpring(gazeRawNormY, { stiffness: 210, damping: 24 });
  const bodyGazeX = useSpring(gazeRawBodyX, { stiffness: 120, damping: 20 });
  const bodyGazeY = useSpring(gazeRawBodyY, { stiffness: 120, damping: 20 });
  const bodyGazeRotate = useSpring(gazeRawBodyRotate, {
    stiffness: 120,
    damping: 20,
  });

  const bodyExpression: AvatarExpression =
    expression === "loading"
      ? "loading"
      : reaction === "petted"
        ? "happy"
        : reaction === "annoyed"
          ? "angry"
          : reaction === "startled" && expression === "sleepy"
            ? "surprised"
            : expression;

  const effectiveExpression: AvatarExpression =
    expression === "loading"
      ? "loading"
      : reaction === "petted"
        ? "happy"
        : reaction === "annoyed"
          ? "angry"
          : expression === "sleepy"
            ? reaction === "startled"
              ? "surprised"
              : reaction === "nod-waking"
                ? "idle"
                : "sleepy"
            : expression;

  useGazeTracking({
    enabled:
      interactive &&
      trackGaze &&
      !shouldReduceMotion &&
      effectiveExpression !== "loading" &&
      effectiveExpression !== "sleepy",
    size,
    targetRef: tapWrapRef,
    gazeRawNormX,
    gazeRawNormY,
    gazeRawBodyX,
    gazeRawBodyY,
    gazeRawBodyRotate,
  });

  useSurfaceProjection({
    shapeDef,
    eyeScale,
    effectiveExpression,
    shouldReduceMotion,
    sphereNormX,
    sphereNormY,
    idleSphereX,
    idleSphereY,
    leftSphereRef,
    rightSphereRef,
  });

  useAutoBlink({
    effectiveExpression,
    shouldReduceMotion,
    isNoddingRef,
    blinkControlsRef,
    leftBlinkRef,
    rightBlinkRef,
  });

  useSleepyNod({
    enabled:
      expression === "sleepy" &&
      !shouldReduceMotion &&
      (reaction === "none" || reaction === "nod-waking"),
    reactionRef,
    setReaction,
    isNoddingRef,
    nodControlsRef,
    tapWrapRef,
    eyesReactRef,
    leftBlinkRef,
    rightBlinkRef,
  });

  const triggerGrumpyReaction = () => {
    if (shouldReduceMotion) return;

    tapDirRef.current *= -1;
    const dir = tapDirRef.current;

    bodyAnimRef.current?.stop();
    eyesAnimRef.current?.stop();

    if (tapWrapRef.current) {
      bodyAnimRef.current = animate(
        tapWrapRef.current,
        {
          x: [0, -6 * dir, 6 * dir, -3 * dir, 0],
          y: [0, 3, -1, 2, 0],
          scaleX: [1, 1.06, 0.98, 1.03, 1],
          scaleY: [1, 0.92, 1.02, 0.96, 1],
          rotate: [0, -4 * dir, 4 * dir, -2 * dir, 0],
        },
        { duration: 0.44, times: [0, 0.22, 0.48, 0.72, 1], ease: EASE_OUT },
      );
    }

    if (eyesReactRef.current) {
      eyesAnimRef.current = animate(
        eyesReactRef.current,
        { x: 0, y: [0, 1.6, -0.3, 0] },
        { duration: 0.38, times: [0, 0.35, 0.78, 1], ease: EASE_OUT },
      );
    }

    stopControls(blinkControlsRef.current);
    for (const eyeEl of [leftBlinkRef.current, rightBlinkRef.current]) {
      if (!eyeEl) continue;
      blinkControlsRef.current.push(
        animate(
          eyeEl,
          { scaleY: [1, 0.56, 1.04, 1], scaleX: [1, 1.07, 0.99, 1], y: 0 },
          { duration: 0.38, times: [0, 0.35, 0.78, 1], ease: EASE_OUT },
        ),
      );
    }
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!interactive || expression === "loading") return;
    if (e.pointerType === "mouse" && e.button !== 0) return;

    didLongPressRef.current = false;
    holdOriginRef.current = { x: e.clientX, y: e.clientY };

    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
    }
    if (reactionRef.current === "petted" && reactionTimerRef.current !== null) {
      window.clearTimeout(reactionTimerRef.current);
      reactionTimerRef.current = null;
    }

    holdTimerRef.current = window.setTimeout(() => {
      holdTimerRef.current = null;
      didLongPressRef.current = true;
      isHoldingRef.current = true;
      tapTimestampsRef.current = [];
      clearTimers();

      isNoddingRef.current = false;
      setReaction("petted");
      emitHaptic([8, 25, 10]);

      if (!shouldReduceMotion && tapWrapRef.current) {
        bodyAnimRef.current?.stop();
        bodyAnimRef.current = animate(
          tapWrapRef.current,
          {
            x: 0,
            y: [0, -6, 0],
            scaleX: [1, 1.06, 0.97, 1],
            scaleY: [1, 0.95, 1.04, 1],
            rotate: 0,
          },
          { duration: 0.42, times: [0, 0.35, 0.72, 1], ease: EASE_OUT },
        );
      }
    }, 420);
  };

  const handlePointerMoveButton = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (holdTimerRef.current === null || !holdOriginRef.current) return;
    const dx = e.clientX - holdOriginRef.current.x;
    const dy = e.clientY - holdOriginRef.current.y;
    if (Math.hypot(dx, dy) > 16) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const handlePointerRelease = () => {
    holdOriginRef.current = null;
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (isHoldingRef.current) {
      isHoldingRef.current = false;
      if (reactionTimerRef.current !== null) {
        window.clearTimeout(reactionTimerRef.current);
      }
      reactionTimerRef.current = window.setTimeout(() => {
        reactionTimerRef.current = null;
        setReaction("none");
      }, 1050);
    }
  };

  const handleAvatarTap = (e: ReactMouseEvent<HTMLButtonElement>) => {
    if (didLongPressRef.current) {
      didLongPressRef.current = false;
      return;
    }

    onTap?.();
    if (!interactive) return;

    const now = Date.now();
    if (expression !== "loading" && expression !== "angry") {
      const recent = tapTimestampsRef.current.filter((ts) => now - ts < 1400);
      recent.push(now);
      tapTimestampsRef.current = recent;

      if (recent.length >= 4 && reactionRef.current !== "annoyed") {
        tapTimestampsRef.current = [];
        clearTimers();
        isNoddingRef.current = false;
        setReaction("annoyed");
        emitHaptic([14, 30, 14]);
        triggerGrumpyReaction();

        reactionTimerRef.current = window.setTimeout(() => {
          reactionTimerRef.current = null;
          setReaction("none");
        }, 2200);
        return;
      }
    }

    if (expression === "sleepy" && reactionRef.current !== "annoyed") {
      emitHaptic([14, 40, 10]);
      clearTimers();
      isNoddingRef.current = false;
      setReaction("startled");

      reactionTimerRef.current = window.setTimeout(() => {
        reactionTimerRef.current = null;
        setReaction("none");
        if (tapWrapRef.current?.isConnected) {
          bodyAnimRef.current?.stop();
          bodyAnimRef.current = animate(
            tapWrapRef.current,
            { x: 0, y: [0, 2.5, 0], scaleY: [1, 0.98, 1] },
            { duration: 0.95, ease: EASE_SLEEPY },
          );
        }
      }, 1200);

      if (shouldReduceMotion) return;

      tapDirRef.current *= -1;
      const dir = tapDirRef.current;

      stopControls(nodControlsRef.current);
      stopControls(blinkControlsRef.current);
      bodyAnimRef.current?.stop();
      eyesAnimRef.current?.stop();

      if (tapWrapRef.current) {
        bodyAnimRef.current = animate(
          tapWrapRef.current,
          {
            x: 0,
            y: [0, -16, 2, -4, 0],
            scaleX: [1, 0.92, 1.07, 0.98, 1],
            scaleY: [1, 1.09, 0.94, 1.02, 1],
            rotate: [0, -6 * dir, 4 * dir, -1.5 * dir, 0],
          },
          { duration: 0.58, times: [0, 0.24, 0.54, 0.78, 1], ease: EASE_OUT },
        );
      }

      if (eyesReactRef.current) {
        eyesAnimRef.current = animate(
          eyesReactRef.current,
          { x: 0, y: [2, -2.5, 0] },
          { duration: 0.36, times: [0, 0.4, 1], ease: EASE_OUT },
        );
      }

      for (const eyeEl of [leftBlinkRef.current, rightBlinkRef.current]) {
        if (!eyeEl) continue;
        blinkControlsRef.current.push(
          animate(
            eyeEl,
            { scaleX: [1.04, 0.97, 1], scaleY: [0.7, 1.15, 1], y: 0 },
            { duration: 0.36, times: [0, 0.4, 1], ease: EASE_OUT },
          ),
        );
      }
      return;
    }

    if (effectiveExpression === "angry") {
      emitHaptic([12, 28, 12]);
      triggerGrumpyReaction();
      return;
    }

    emitHaptic(10);
    if (shouldReduceMotion) return;

    // Resolve normalized pointer offset relative to avatar center (keyboard clicks fall back to center).
    let rx = 0;
    let ry = 0;
    if (e.detail > 0 && tapWrapRef.current) {
      const rect = tapWrapRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        rx = Math.max(
          -1,
          Math.min(
            1,
            (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2),
          ),
        );
        ry = Math.max(
          -1,
          Math.min(
            1,
            (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2),
          ),
        );
      }
    }

    const absX = Math.abs(rx);
    const absY = Math.abs(ry);
    const zone: "top" | "bottom" | "left" | "right" | "center" =
      ry < -0.28 && absY >= absX
        ? "top"
        : ry > 0.28 && absY >= absX
          ? "bottom"
          : absX > 0.22
            ? rx < 0
              ? "left"
              : "right"
            : "center";

    bodyAnimRef.current?.stop();
    eyesAnimRef.current?.stop();

    const triggerBothEyesBlink = () => {
      if (effectiveExpression === "loading") return;
      stopControls(blinkControlsRef.current);
      const targets: Array<{ side: "left" | "right"; el: SVGGElement | null }> =
        [
          { side: "left", el: leftBlinkRef.current },
          { side: "right", el: rightBlinkRef.current },
        ];
      for (const { side, el } of targets) {
        if (!el) continue;
        const profile = getBlinkProfile(effectiveExpression, side);
        blinkControlsRef.current.push(
          animate(el, profile.keyframes, profile.options),
        );
      }
    };

    if (zone === "top") {
      // Head boop: elastic downward squash & widen, then spring rebound.
      if (tapWrapRef.current) {
        bodyAnimRef.current = animate(
          tapWrapRef.current,
          {
            x: 0,
            y: [0, 7.5, -3.5, 0.8, 0],
            scaleX: [1, 1.11, 0.96, 1.01, 1],
            scaleY: [1, 0.87, 1.05, 0.99, 1],
            rotate: [0, rx * 5, -rx * 1.6, 0.3 * rx, 0],
          },
          { duration: 0.48, times: [0, 0.24, 0.56, 0.82, 1], ease: EASE_OUT },
        );
      }
      if (eyesReactRef.current && effectiveExpression !== "loading") {
        eyesAnimRef.current = animate(
          eyesReactRef.current,
          { x: 0, y: [0, 2.2, -0.8, 0] },
          { duration: 0.42, times: [0, 0.26, 0.62, 1], ease: EASE_OUT },
        );
      }
      triggerBothEyesBlink();
      return;
    }

    if (zone === "bottom") {
      // Under-bounce: spring higher like a soft ball pushed from below.
      if (tapWrapRef.current) {
        bodyAnimRef.current = animate(
          tapWrapRef.current,
          {
            x: 0,
            y: [0, -15, 2.5, -2.2, 0],
            scaleX: [1, 0.92, 1.06, 0.99, 1],
            scaleY: [1, 1.1, 0.94, 1.01, 1],
            rotate: [0, -rx * 6, rx * 2, -0.4 * rx, 0],
          },
          { duration: 0.54, times: [0, 0.28, 0.62, 0.84, 1], ease: EASE_OUT },
        );
      }
      if (effectiveExpression !== "loading") {
        if (eyesReactRef.current) {
          eyesAnimRef.current = animate(
            eyesReactRef.current,
            { x: 0, y: [0, -2.4, 0.6, 0] },
            { duration: 0.44, times: [0, 0.3, 0.68, 1], ease: EASE_OUT },
          );
        }
        stopControls(blinkControlsRef.current);
        for (const eyeEl of [leftBlinkRef.current, rightBlinkRef.current]) {
          if (!eyeEl) continue;
          blinkControlsRef.current.push(
            animate(
              eyeEl,
              { scaleY: [1, 1.12, 0.96, 1], scaleX: [1, 0.96, 1.03, 1], y: 0 },
              { duration: 0.36, times: [0, 0.32, 0.72, 1], ease: EASE_OUT },
            ),
          );
        }
      }
      return;
    }

    if (zone === "left" || zone === "right") {
      // Side cheek poke: nudge & tilt away from finger, wink the poked eye.
      const pushDir = zone === "left" ? 1 : -1;
      if (tapWrapRef.current) {
        bodyAnimRef.current = animate(
          tapWrapRef.current,
          {
            x: [0, 8.5 * pushDir, -2.2 * pushDir, 0],
            y: [0, -2.2, 0.8, 0],
            rotate: [0, 8.5 * pushDir, -2.2 * pushDir, 0],
            scaleX: [1, 0.93, 1.03, 1],
            scaleY: [1, 1.04, 0.98, 1],
          },
          { duration: 0.48, times: [0, 0.26, 0.64, 1], ease: EASE_OUT },
        );
      }
      if (effectiveExpression !== "loading") {
        if (eyesReactRef.current) {
          eyesAnimRef.current = animate(
            eyesReactRef.current,
            { x: [0, 2.2 * pushDir, -0.5 * pushDir, 0], y: [0, -0.6, 0.2, 0] },
            { duration: 0.42, times: [0, 0.28, 0.66, 1], ease: EASE_OUT },
          );
        }
        stopControls(blinkControlsRef.current);
        const pokedEl =
          zone === "left" ? leftBlinkRef.current : rightBlinkRef.current;
        const otherEl =
          zone === "left" ? rightBlinkRef.current : leftBlinkRef.current;
        const isArcEye =
          effectiveExpression === "happy" ||
          (effectiveExpression === "wink" && zone === "right");

        if (pokedEl) {
          blinkControlsRef.current.push(
            animate(
              pokedEl,
              isArcEye
                ? {
                    scaleY: [1, 0.62, 0.62, 1.05, 1],
                    scaleX: [1, 1.09, 1.09, 0.98, 1],
                    y: [0, -0.4, -0.4, 0, 0],
                  }
                : {
                    scaleY: [1, 0.08, 0.08, 1.06, 1],
                    scaleX: [1, 1.14, 1.14, 0.97, 1],
                    y: [0, 0.7, 0.7, -0.2, 0],
                  },
              {
                duration: 0.34,
                times: [0, 0.2, 0.6, 0.86, 1],
                ease: EASE_OUT,
              },
            ),
          );
        }
        if (otherEl) {
          blinkControlsRef.current.push(
            animate(
              otherEl,
              { scaleY: [1, 1.08, 1], scaleX: [1, 0.97, 1], y: 0 },
              { duration: 0.32, times: [0, 0.38, 1], ease: EASE_OUT },
            ),
          );
        }
      }
      return;
    }

    // Center tap / keyboard activation: balanced bounce & blink.
    tapDirRef.current *= -1;
    const dir = tapDirRef.current;

    if (tapWrapRef.current) {
      bodyAnimRef.current = animate(
        tapWrapRef.current,
        {
          x: 0,
          y: [0, -10, 0],
          scaleX: [1, 0.97, 1.02, 1],
          scaleY: [1, 1.04, 0.98, 1],
          rotate: [0, 3 * dir, -0.8 * dir, 0],
        },
        { duration: 0.48, times: [0, 0.35, 0.72, 1], ease: EASE_OUT },
      );
    }

    if (eyesReactRef.current && effectiveExpression !== "loading") {
      eyesAnimRef.current = animate(
        eyesReactRef.current,
        { x: 0, y: [0, -1, 0] },
        { duration: 0.34, times: [0, 0.42, 1], ease: "easeInOut" },
      );
    }
    triggerBothEyesBlink();
  };

  const svgContent = (
    <div
      ref={shapePopRef}
      data-slot={interactive ? undefined : "bot-avatar"}
      data-shape={interactive ? undefined : shapeDef.id}
      data-expression={interactive ? undefined : effectiveExpression}
      style={{ willChange: "transform" }}
    >
      <div ref={tapWrapRef} style={{ willChange: "transform" }}>
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 100 100"
          fill="none"
          role="img"
          aria-hidden={interactive ? "true" : undefined}
          aria-label={interactive ? undefined : ariaLabel}
          className={className}
          style={{
            userSelect: "none",
            WebkitUserSelect: "none",
            overflow: "visible",
            display: "block",
            pointerEvents: tightHitbox ? "none" : undefined,
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : BODY_IDLE_MOTION[bodyExpression].animate
          }
          transition={
            shouldReduceMotion
              ? undefined
              : BODY_IDLE_MOTION[bodyExpression].transition
          }
        >
          <defs>
            <clipPath id={clipId}>
              <path d={shapeDef.path} />
            </clipPath>
          </defs>

          <motion.g
            style={{
              x: shouldReduceMotion ? 0 : bodyGazeX,
              y: shouldReduceMotion ? 0 : bodyGazeY,
              rotate: shouldReduceMotion ? 0 : bodyGazeRotate,
              transformBox: "fill-box",
              transformOrigin: "center",
              pointerEvents: tightHitbox && interactive ? "auto" : undefined,
              cursor: tightHitbox && interactive ? "pointer" : undefined,
            }}
          >
            {/* Flat tinted organic body */}
            <path
              d={shapeDef.path}
              fill={bodyColor}
              style={{
                transition: shouldReduceMotion ? undefined : "fill 200ms ease",
              }}
            />

            <g clipPath={`url(#${clipId})`}>
              <motion.g
                animate={
                  shouldReduceMotion
                    ? { x: 0, y: 0, scale: 1, scaleY: 1 }
                    : {
                        x: 0,
                        y: 0,
                        scale:
                          EYE_GROUP_MOTION[effectiveExpression].animate.scale,
                        scaleY:
                          EYE_GROUP_MOTION[effectiveExpression].animate.scaleY,
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : EYE_GROUP_MOTION[effectiveExpression].transition
                }
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              >
                <g
                  ref={eyesReactRef}
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center",
                  }}
                >
                  <AnimatePresence mode="sync" initial={false}>
                    {effectiveExpression !== "loading" ? (
                      <motion.g
                        key="facial-eyes"
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, scale: 0.5 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { opacity: 0, scale: 0.5 }
                        }
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.22, ease: EASE_OUT }
                        }
                        style={{
                          transformBox: "fill-box",
                          transformOrigin: "center",
                        }}
                      >
                        {(["left", "right"] as const).map((side) => {
                          const pose = EYE_POSES[effectiveExpression];
                          const d =
                            side === "left" ? pose.leftPath : pose.rightPath;

                          return (
                            <g
                              key={side}
                              ref={
                                side === "left" ? leftSphereRef : rightSphereRef
                              }
                            >
                              <g
                                ref={
                                  side === "left" ? leftBlinkRef : rightBlinkRef
                                }
                                style={{
                                  transformBox: "fill-box",
                                  transformOrigin: "center",
                                }}
                              >
                                <motion.path
                                  d={d}
                                  fill={eyeColor}
                                  initial={false}
                                  animate={{ d }}
                                  transition={
                                    shouldReduceMotion
                                      ? { duration: 0 }
                                      : effectiveExpression === "sleepy"
                                        ? {
                                            d: {
                                              duration: 0.95,
                                              ease: EASE_SLEEPY,
                                            },
                                          }
                                        : {
                                            d: {
                                              duration: 0.28,
                                              ease: EASE_OUT,
                                            },
                                          }
                                  }
                                />
                              </g>
                            </g>
                          );
                        })}
                      </motion.g>
                    ) : (
                      <motion.g
                        key="loading"
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, scale: 0.55 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { opacity: 0, scale: 0.55 }
                        }
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { duration: 0.24, ease: EASE_OUT }
                        }
                        style={{
                          transformBox: "fill-box",
                          transformOrigin: "center",
                        }}
                      >
                        <g transform={loadingTransform}>
                          <g transform="translate(50 50)">
                            <circle
                              cx="0"
                              cy="0"
                              r="14"
                              stroke={eyeColor}
                              strokeOpacity="0.24"
                              strokeWidth="5.5"
                              fill="none"
                            />
                            <motion.circle
                              cx="0"
                              cy="0"
                              r="14"
                              stroke={eyeColor}
                              strokeWidth="5.5"
                              strokeLinecap="round"
                              strokeDasharray="34 88"
                              fill="none"
                              style={{
                                transformBox: "fill-box",
                                transformOrigin: "center",
                              }}
                              animate={
                                shouldReduceMotion
                                  ? undefined
                                  : { rotate: [0, 360] }
                              }
                              transition={
                                shouldReduceMotion
                                  ? undefined
                                  : {
                                      duration: 0.9,
                                      repeat: Number.POSITIVE_INFINITY,
                                      ease: "linear",
                                    }
                              }
                            />
                          </g>
                        </g>
                      </motion.g>
                    )}
                  </AnimatePresence>
                </g>
              </motion.g>
            </g>
          </motion.g>
        </motion.svg>
      </div>
    </div>
  );

  if (!interactive) {
    return svgContent;
  }

  return (
    <button
      type="button"
      data-slot="bot-avatar"
      data-shape={shapeDef.id}
      data-expression={effectiveExpression}
      onClick={handleAvatarTap}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMoveButton}
      onPointerUp={handlePointerRelease}
      onPointerCancel={handlePointerRelease}
      onPointerLeave={handlePointerRelease}
      className={buttonClassName || undefined}
      style={{
        padding: interactivePadding,
        borderRadius: 9999,
        border: "none",
        background: "transparent",
        cursor: tightHitbox ? "default" : "pointer",
        pointerEvents: tightHitbox ? "none" : undefined,
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTapHighlightColor: "transparent",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        appearance: "none",
      }}
      aria-label={ariaLabel}
    >
      <motion.div
        whileTap={shouldReduceMotion ? undefined : { scale: 0.95, y: 2 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
      >
        {svgContent}
      </motion.div>
    </button>
  );
};

export default BotAvatar;
