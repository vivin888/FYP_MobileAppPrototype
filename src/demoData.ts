// demoData.ts — TypeScript port of Python demo data generation for SignAvatar
// Generates 240 frames (8 seconds @ 30 fps) of ISL-inspired animation.
// Output matches MediaPipe landmark format exactly.

// ─── Types ───────────────────────────────────────────────────────────────────

interface PoseLandmark {
  x: number;
  y: number;
  z: number;
  v: number;
}

interface HandLandmark {
  x: number;
  y: number;
  z: number;
}

interface FrameData {
  pose: PoseLandmark[];
  left_hand: HandLandmark[];
  right_hand: HandLandmark[];
}

export interface LandmarkData {
  fps: number;
  original_fps: number;
  width: number;
  height: number;
  total_frames: number;
  original_total_frames: number;
  is_demo: boolean;
  frames: FrameData[];
}

// ─── Base Pose (33 landmarks) ────────────────────────────────────────────────

const BASE_POSE: PoseLandmark[] = [
  { x: 0.50,  y: 0.22, z: -0.05,  v: 0.99 }, // 0  Nose
  { x: 0.48,  y: 0.20, z: -0.06,  v: 0.99 }, // 1  L_eye_inner
  { x: 0.47,  y: 0.20, z: -0.06,  v: 0.99 }, // 2  L_eye
  { x: 0.46,  y: 0.20, z: -0.05,  v: 0.99 }, // 3  L_eye_outer
  { x: 0.52,  y: 0.20, z: -0.06,  v: 0.99 }, // 4  R_eye_inner
  { x: 0.53,  y: 0.20, z: -0.06,  v: 0.99 }, // 5  R_eye
  { x: 0.54,  y: 0.20, z: -0.05,  v: 0.99 }, // 6  R_eye_outer
  { x: 0.44,  y: 0.21, z: -0.02,  v: 0.99 }, // 7  L_ear
  { x: 0.56,  y: 0.21, z: -0.02,  v: 0.99 }, // 8  R_ear
  { x: 0.48,  y: 0.25, z: -0.04,  v: 0.99 }, // 9  Mouth_L
  { x: 0.52,  y: 0.25, z: -0.04,  v: 0.99 }, // 10 Mouth_R
  { x: 0.40,  y: 0.32, z:  0.00,  v: 0.99 }, // 11 L_shoulder
  { x: 0.60,  y: 0.32, z:  0.00,  v: 0.99 }, // 12 R_shoulder
  { x: 0.35,  y: 0.48, z:  0.01,  v: 0.99 }, // 13 L_elbow
  { x: 0.65,  y: 0.48, z:  0.01,  v: 0.99 }, // 14 R_elbow
  { x: 0.34,  y: 0.60, z:  0.02,  v: 0.99 }, // 15 L_wrist
  { x: 0.66,  y: 0.60, z:  0.02,  v: 0.99 }, // 16 R_wrist
  { x: 0.335, y: 0.62, z:  0.02,  v: 0.99 }, // 17 L_pinky
  { x: 0.665, y: 0.62, z:  0.02,  v: 0.99 }, // 18 R_pinky
  { x: 0.338, y: 0.63, z:  0.02,  v: 0.99 }, // 19 L_index
  { x: 0.662, y: 0.63, z:  0.02,  v: 0.99 }, // 20 R_index
  { x: 0.345, y: 0.61, z:  0.01,  v: 0.99 }, // 21 L_thumb
  { x: 0.655, y: 0.61, z:  0.01,  v: 0.99 }, // 22 R_thumb
  { x: 0.45,  y: 0.62, z:  0.00,  v: 0.99 }, // 23 L_hip
  { x: 0.55,  y: 0.62, z:  0.00,  v: 0.99 }, // 24 R_hip
  { x: 0.44,  y: 0.78, z:  0.01,  v: 0.99 }, // 25 L_knee
  { x: 0.56,  y: 0.78, z:  0.01,  v: 0.99 }, // 26 R_knee
  { x: 0.44,  y: 0.92, z:  0.00,  v: 0.99 }, // 27 L_ankle
  { x: 0.56,  y: 0.92, z:  0.00,  v: 0.99 }, // 28 R_ankle
  { x: 0.44,  y: 0.94, z:  0.01,  v: 0.99 }, // 29 L_heel
  { x: 0.56,  y: 0.94, z:  0.01,  v: 0.99 }, // 30 R_heel
  { x: 0.43,  y: 0.95, z: -0.01,  v: 0.99 }, // 31 L_foot
  { x: 0.57,  y: 0.95, z: -0.01,  v: 0.99 }, // 32 R_foot
];

// ─── Hand Shapes (21 landmarks each, relative offsets from wrist) ────────────

const OPEN_PALM: HandLandmark[] = [
  { x:  0.0,    y:  0.0,    z:  0.0    },
  { x: -0.015,  y: -0.02,   z: -0.005  },
  { x: -0.025,  y: -0.04,   z: -0.008  },
  { x: -0.03,   y: -0.06,   z: -0.01   },
  { x: -0.032,  y: -0.075,  z: -0.01   },
  { x: -0.01,   y: -0.04,   z: -0.015  },
  { x: -0.012,  y: -0.07,   z: -0.018  },
  { x: -0.013,  y: -0.09,   z: -0.02   },
  { x: -0.014,  y: -0.105,  z: -0.02   },
  { x:  0.0,    y: -0.04,   z: -0.015  },
  { x:  0.0,    y: -0.075,  z: -0.018  },
  { x:  0.0,    y: -0.095,  z: -0.02   },
  { x:  0.0,    y: -0.11,   z: -0.02   },
  { x:  0.012,  y: -0.038,  z: -0.012  },
  { x:  0.014,  y: -0.065,  z: -0.015  },
  { x:  0.015,  y: -0.085,  z: -0.018  },
  { x:  0.015,  y: -0.1,    z: -0.018  },
  { x:  0.022,  y: -0.032,  z: -0.008  },
  { x:  0.028,  y: -0.05,   z: -0.01   },
  { x:  0.032,  y: -0.065,  z: -0.012  },
  { x:  0.034,  y: -0.078,  z: -0.012  },
];

const POINT_UP: HandLandmark[] = [
  { x:  0.0,    y:  0.0,    z:  0.0    },
  { x: -0.015,  y: -0.02,   z: -0.005  },
  { x: -0.02,   y: -0.03,   z:  0.005  },
  { x: -0.018,  y: -0.022,  z:  0.012  },
  { x: -0.015,  y: -0.018,  z:  0.015  },
  { x: -0.01,   y: -0.04,   z: -0.015  },
  { x: -0.012,  y: -0.07,   z: -0.018  },
  { x: -0.013,  y: -0.09,   z: -0.02   },
  { x: -0.014,  y: -0.105,  z: -0.02   },
  { x:  0.0,    y: -0.04,   z: -0.015  },
  { x:  0.0,    y: -0.055,  z:  0.005  },
  { x:  0.0,    y: -0.045,  z:  0.015  },
  { x:  0.0,    y: -0.038,  z:  0.018  },
  { x:  0.012,  y: -0.038,  z: -0.012  },
  { x:  0.012,  y: -0.048,  z:  0.005  },
  { x:  0.01,   y: -0.04,   z:  0.012  },
  { x:  0.008,  y: -0.035,  z:  0.015  },
  { x:  0.022,  y: -0.032,  z: -0.008  },
  { x:  0.022,  y: -0.04,   z:  0.005  },
  { x:  0.02,   y: -0.035,  z:  0.012  },
  { x:  0.018,  y: -0.03,   z:  0.015  },
];

const FIST: HandLandmark[] = [
  { x:  0.0,    y:  0.0,    z:  0.0    },
  { x: -0.015,  y: -0.02,   z: -0.005  },
  { x: -0.02,   y: -0.03,   z:  0.005  },
  { x: -0.018,  y: -0.022,  z:  0.012  },
  { x: -0.015,  y: -0.018,  z:  0.015  },
  { x: -0.01,   y: -0.035,  z: -0.01   },
  { x: -0.012,  y: -0.045,  z:  0.005  },
  { x: -0.01,   y: -0.038,  z:  0.015  },
  { x: -0.008,  y: -0.032,  z:  0.018  },
  { x:  0.0,    y: -0.035,  z: -0.01   },
  { x:  0.0,    y: -0.048,  z:  0.005  },
  { x:  0.0,    y: -0.04,   z:  0.015  },
  { x:  0.0,    y: -0.035,  z:  0.018  },
  { x:  0.012,  y: -0.033,  z: -0.008  },
  { x:  0.012,  y: -0.045,  z:  0.005  },
  { x:  0.01,   y: -0.038,  z:  0.012  },
  { x:  0.008,  y: -0.033,  z:  0.015  },
  { x:  0.022,  y: -0.028,  z: -0.005  },
  { x:  0.022,  y: -0.038,  z:  0.005  },
  { x:  0.02,   y: -0.032,  z:  0.012  },
  { x:  0.018,  y: -0.028,  z:  0.015  },
];

const VICTORY: HandLandmark[] = [
  { x:  0.0,    y:  0.0,    z:  0.0    },
  { x: -0.015,  y: -0.02,   z: -0.005  },
  { x: -0.02,   y: -0.03,   z:  0.005  },
  { x: -0.018,  y: -0.022,  z:  0.012  },
  { x: -0.015,  y: -0.018,  z:  0.015  },
  { x: -0.012,  y: -0.04,   z: -0.015  },
  { x: -0.015,  y: -0.07,   z: -0.018  },
  { x: -0.016,  y: -0.09,   z: -0.02   },
  { x: -0.017,  y: -0.105,  z: -0.02   },
  { x:  0.002,  y: -0.04,   z: -0.015  },
  { x:  0.004,  y: -0.075,  z: -0.018  },
  { x:  0.005,  y: -0.095,  z: -0.02   },
  { x:  0.005,  y: -0.11,   z: -0.02   },
  { x:  0.012,  y: -0.033,  z: -0.008  },
  { x:  0.012,  y: -0.045,  z:  0.005  },
  { x:  0.01,   y: -0.038,  z:  0.012  },
  { x:  0.008,  y: -0.033,  z:  0.015  },
  { x:  0.022,  y: -0.028,  z: -0.005  },
  { x:  0.022,  y: -0.038,  z:  0.005  },
  { x:  0.02,   y: -0.032,  z:  0.012  },
  { x:  0.018,  y: -0.028,  z:  0.015  },
];

// ─── Easing Functions ────────────────────────────────────────────────────────

function easeInOut(t: number): number {
  return t * t * (3 - 2 * t);
}

function easeOut(t: number): number {
  return 1 - (1 - t) * (1 - t);
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function _lerpShape(shapeA: HandLandmark[], shapeB: HandLandmark[], t: number): HandLandmark[] {
  const result: HandLandmark[] = [];
  for (let i = 0; i < shapeA.length; i++) {
    result.push({
      x: shapeA[i].x + (shapeB[i].x - shapeA[i].x) * t,
      y: shapeA[i].y + (shapeB[i].y - shapeA[i].y) * t,
      z: shapeA[i].z + (shapeB[i].z - shapeA[i].z) * t,
    });
  }
  return result;
}

function _handFromShape(
  wristX: number,
  wristY: number,
  wristZ: number,
  shape: HandLandmark[],
  isLeft: boolean,
): HandLandmark[] {
  const result: HandLandmark[] = [];
  for (const lm of shape) {
    result.push({
      x: wristX + (isLeft ? -lm.x : lm.x),
      y: wristY + lm.y,
      z: wristZ + lm.z,
    });
  }
  return result;
}

function round6(v: number): number {
  return Math.round(v * 1e6) / 1e6;
}

function round2(v: number): number {
  return Math.round(v * 1e2) / 1e2;
}

// ─── Main Generator ──────────────────────────────────────────────────────────

export function generateDemoData(): LandmarkData {
  const TOTAL_FRAMES = 240;
  const PHASE_LENGTH = 60;

  const frames: FrameData[] = [];

  for (let frameIdx = 0; frameIdx < TOTAL_FRAMES; frameIdx++) {
    // Deep-copy the base pose for this frame
    const pose: PoseLandmark[] = BASE_POSE.map((lm) => ({ ...lm }));

    const phase = Math.floor(frameIdx / PHASE_LENGTH);
    const frameInPhase = frameIdx % PHASE_LENGTH;
    const t = frameInPhase / 59;

    let rightHandShape: HandLandmark[];
    let leftHandShape: HandLandmark[];

    // ── Phase-specific arm & hand logic ──────────────────────────────────

    if (phase === 0) {
      // Phase 1: HELLO (frames 0-59)
      const et = easeInOut(t);

      rightHandShape = _lerpShape(FIST, OPEN_PALM, et);
      leftHandShape = FIST;

      // Right shoulder(12): x stays 0.60
      pose[12].x = 0.60;
      // Right elbow(14): raises
      pose[14].y = 0.48 - 0.15 * et;
      pose[14].x = 0.62;
      // Right wrist(16): raises with wave
      pose[16].y = 0.60 - 0.30 * et + Math.sin(t * 5 * Math.PI) * 0.03;
      pose[16].x = 0.63;

    } else if (phase === 1) {
      // Phase 2: POINT (frames 60-119)
      const et = easeOut(t);

      rightHandShape = _lerpShape(OPEN_PALM, POINT_UP, et);
      leftHandShape = FIST;

      const angle = t * 3 * Math.PI; // 1.5 rotations
      // Right elbow(14)
      pose[14].x = 0.58;
      pose[14].y = 0.40;
      // Right wrist(16)
      pose[16].x = 0.56 + Math.cos(angle) * 0.04;
      pose[16].y = 0.32 + Math.sin(angle) * 0.04;

    } else if (phase === 2) {
      // Phase 3: VICTORY (frames 120-179)
      const et = easeInOut(t);

      rightHandShape = _lerpShape(POINT_UP, VICTORY, et);
      leftHandShape = _lerpShape(FIST, VICTORY, et);

      // Both arms rise symmetrically
      pose[14].x = 0.62;
      pose[14].y = 0.38 - 0.06 * et;
      pose[16].x = 0.62;
      pose[16].y = 0.28 - 0.06 * et + Math.sin(t * 4 * Math.PI) * 0.005;

      pose[13].x = 0.38;
      pose[13].y = 0.38 - 0.06 * et;
      pose[15].x = 0.38;
      pose[15].y = 0.28 - 0.06 * et + Math.sin(t * 4 * Math.PI) * 0.005;

    } else {
      // Phase 4: REST (frames 180-239)
      const et = easeInOut(t);

      rightHandShape = _lerpShape(VICTORY, FIST, et);
      leftHandShape = _lerpShape(VICTORY, FIST, et);

      // Arms return to base pose via lerp
      pose[14].x = 0.62 + (0.65 - 0.62) * et;
      pose[14].y = 0.32 + (0.48 - 0.32) * et;
      pose[16].x = 0.62 + (0.66 - 0.62) * et;
      pose[16].y = 0.22 + (0.60 - 0.22) * et;

      pose[13].x = 0.38 + (0.35 - 0.38) * et;
      pose[13].y = 0.32 + (0.48 - 0.32) * et;
      pose[15].x = 0.38 + (0.34 - 0.38) * et;
      pose[15].y = 0.22 + (0.60 - 0.22) * et;
    }

    // ── Secondary markers (pose indices 17-22) ──────────────────────────

    const lwX = pose[15].x;
    const lwY = pose[15].y;
    const rwX = pose[16].x;
    const rwY = pose[16].y;

    pose[17].x = lwX - 0.005; // L_pinky
    pose[17].y = lwY + 0.02;
    pose[18].x = rwX + 0.005; // R_pinky
    pose[18].y = rwY + 0.02;
    pose[19].x = lwX - 0.002; // L_index
    pose[19].y = lwY + 0.03;
    pose[20].x = rwX + 0.002; // R_index
    pose[20].y = rwY + 0.03;
    pose[21].x = lwX + 0.005; // L_thumb
    pose[21].y = lwY + 0.01;
    pose[22].x = rwX - 0.005; // R_thumb
    pose[22].y = rwY + 0.01;

    // ── Global effects ──────────────────────────────────────────────────

    const tGlobal = frameIdx / 239;

    // Breathing: sin(tGlobal * 4π) * 0.003 added to Y of landmarks 0-12
    const breathOffset = Math.sin(tGlobal * 4 * Math.PI) * 0.003;
    for (let i = 0; i <= 12; i++) {
      pose[i].y += breathOffset;
    }

    // Body sway: sin(tGlobal * 2.5π) * 0.003 added to X of ALL landmarks
    const swayOffset = Math.sin(tGlobal * 2.5 * Math.PI) * 0.003;
    for (let i = 0; i < 33; i++) {
      pose[i].x += swayOffset;
    }

    // ── Build hand landmark arrays ──────────────────────────────────────

    const leftHand = _handFromShape(pose[15].x, pose[15].y, pose[15].z, leftHandShape, true);
    const rightHand = _handFromShape(pose[16].x, pose[16].y, pose[16].z, rightHandShape, false);

    // ── Round values ────────────────────────────────────────────────────

    for (const lm of pose) {
      lm.x = round6(lm.x);
      lm.y = round6(lm.y);
      lm.z = round6(lm.z);
      lm.v = round2(lm.v);
    }
    for (const lm of leftHand) {
      lm.x = round6(lm.x);
      lm.y = round6(lm.y);
      lm.z = round6(lm.z);
    }
    for (const lm of rightHand) {
      lm.x = round6(lm.x);
      lm.y = round6(lm.y);
      lm.z = round6(lm.z);
    }

    frames.push({
      pose,
      left_hand: leftHand,
      right_hand: rightHand,
    });
  }

  return {
    fps: 30,
    original_fps: 30,
    width: 1280,
    height: 720,
    total_frames: 240,
    original_total_frames: 240,
    is_demo: true,
    frames,
  };
}
