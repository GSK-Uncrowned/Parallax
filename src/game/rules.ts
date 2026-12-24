export type HoldableId = 'lamp' | 'chair' | 'sphere' | null;
export type GameMode = 'title' | 'playing' | 'paused' | 'gameover';

export interface Box2D {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface Point2D {
  x: number;
  z: number;
}

export interface LevelDef {
  id: number; // 1..10
  title: string;
  intro: string;
  lampOn: boolean;
  lampPos: { x: number; y: number; z: number };
  chairPos: Point2D;
  chairYaw: number;
  spherePos: { x: number; y: number; z: number } | null;
  hasShelf: boolean;
  shelfCenter: Point2D;
  wellPos: Point2D;
  hasCage: boolean;
  hasLid: boolean;
  hasPartition: boolean;
  partitionBox: Box2D | null;
  plateLid: Point2D | null;
  plateDoor: Point2D | null;
  hintPos: Point2D | null;
  hintKind: 'lamp' | 'chair' | 'plate' | null;
  hintLabel: string;
  moodBgWarm: number;
  moodBgCool: number;
  moodMoon: number;
}

export interface PuzzleState {
  levelIndex: number; // 0..9
  lampOn: boolean;
  lampX: number;
  lampY: number;
  lampZ: number;
  chairX: number;
  chairZ: number;
  chairYaw: number;
  sphereX: number;
  sphereY: number;
  sphereZ: number;
  holding: HoldableId;
  hasKey: boolean;
  keyRaised: boolean;
  doorOpen: boolean;
  lampToggles: number;
  moveCount: number;
  elapsedSec: number;
  totalMoves: number;
  totalLampToggles: number;
  totalElapsedSec: number;
  discoveries: string[];
  heardLines: string[];
  lastLineId: string | null;
}

export interface RoomConstants {
  readonly minX: number;
  readonly maxX: number;
  readonly minZ: number;
  readonly maxZ: number;
  readonly phaseRadius: number;
  readonly updraftRadius: number;
  readonly plateRadius: number;
  readonly deskCenterX: number;
  readonly deskCenterZ: number;
  readonly deskTopY: number;
  readonly deskBox: Box2D;
  readonly doorX: number;
  readonly doorZ: number;
  readonly sphereRestY: number;
  readonly sphereFloatY: number;
  readonly chairSeatTopY: number;
  readonly keyRestY: number;
  readonly keyFloatY: number;
}

export const ROOM: RoomConstants = {
  minX: -2.68,
  maxX: 2.68,
  minZ: -2.92,
  maxZ: 2.95,
  phaseRadius: 2.05,
  updraftRadius: 0.62,
  plateRadius: 0.56,
  deskCenterX: -1.90,
  deskCenterZ: -0.98,
  deskTopY: 0.79,
  deskBox: { minX: -2.95, maxX: -0.95, minZ: -1.78, maxZ: -0.18 },
  doorX: 3.16,
  doorZ: -0.60,
  sphereRestY: 0.085,
  sphereFloatY: 1.08,
  chairSeatTopY: 0.50,
  keyRestY: 0.048,
  keyFloatY: 1.18,
};

export const LEVELS: readonly LevelDef[] = [
  // L1: Super intuitive onboarding — Lamp phases wood! Uncaged key gleaming inside shelf.
  {
    id: 1,
    title: 'I. The Threshold',
    intro: 'The Study. One glowing lamp, one stubborn bookshelf, one key hiding in plain sight.',
    lampOn: true,
    lampPos: { x: -1.52, y: 0.79, z: -1.04 },
    chairPos: { x: -0.35, z: 0.35 },
    chairYaw: -0.35,
    spherePos: null,
    hasShelf: true,
    shelfCenter: { x: 1.35, z: -3.14 },
    wellPos: { x: 1.35, z: -2.98 },
    hasCage: false,
    hasLid: false,
    hasPartition: false,
    partitionBox: null,
    plateLid: null,
    plateDoor: null,
    hintPos: { x: 1.35, z: -1.95 },
    hintKind: 'lamp',
    hintLabel: 'Place Lamp Here',
    moodBgWarm: 0x18141c,
    moodBgCool: 0x0f1a2d,
    moodMoon: 0x9ec4ff,
  },
  // L2: Super intuitive onboarding — Chair updraft lifts brass key straight out of open cage!
  {
    id: 2,
    title: 'II. The Lift',
    intro: 'An open brass cage in the center of the floor. And a chair with unusually buoyant upholstery.',
    lampOn: true,
    lampPos: { x: -1.52, y: 0.79, z: -1.04 },
    chairPos: { x: 0.25, z: -0.55 },
    chairYaw: -0.45,
    spherePos: { x: 0.25, y: 1.08, z: -0.55 },
    hasShelf: false,
    shelfCenter: { x: 1.35, z: -3.14 },
    wellPos: { x: 1.35, z: -2.45 },
    hasCage: true,
    hasLid: false,
    hasPartition: false,
    partitionBox: null,
    plateLid: null,
    plateDoor: null,
    hintPos: { x: 1.35, z: -2.45 },
    hintKind: 'chair',
    hintLabel: 'Place Chair Here',
    moodBgWarm: 0x1a151c,
    moodBgCool: 0x101c30,
    moodMoon: 0x9ec4ff,
  },
  // L3: Classic Study — Combine Lamp + Chair for the first time!
  {
    id: 3,
    title: 'III. First Synthesis',
    intro: 'Both habits in one room now. Try not to confuse the furniture.',
    lampOn: true,
    lampPos: { x: -1.52, y: 0.79, z: -1.04 },
    chairPos: { x: 0.25, z: -0.65 },
    chairYaw: -0.45,
    spherePos: { x: 0.25, y: 1.08, z: -0.65 },
    hasShelf: true,
    shelfCenter: { x: 1.35, z: -3.14 },
    wellPos: { x: 1.35, z: -2.98 },
    hasCage: true,
    hasLid: false,
    hasPartition: false,
    partitionBox: null,
    plateLid: null,
    plateDoor: null,
    hintPos: null,
    hintKind: null,
    hintLabel: '',
    moodBgWarm: 0x19131b,
    moodBgCool: 0x0e192b,
    moodMoon: 0x94baff,
  },
  // L4: Cold Moonlight — Lamp begins OFF!
  {
    id: 4,
    title: 'IV. Cold Moonlight',
    intro: 'Someone left the lamp off. Everything is awfully solid in the dark.',
    lampOn: false,
    lampPos: { x: -1.52, y: 0.79, z: -1.04 },
    chairPos: { x: -0.35, z: 0.95 },
    chairYaw: 0.4,
    spherePos: { x: -0.35, y: 1.08, z: 0.95 },
    hasShelf: true,
    shelfCenter: { x: 1.35, z: -3.14 },
    wellPos: { x: 1.35, z: -2.98 },
    hasCage: true,
    hasLid: false,
    hasPartition: false,
    partitionBox: null,
    plateLid: null,
    plateDoor: null,
    hintPos: null,
    hintKind: null,
    hintLabel: '',
    moodBgWarm: 0x18151d,
    moodBgCool: 0x0b1526,
    moodMoon: 0x8bb6ff,
  },
  // L5: Introduce Brass Floor Plate wired to the Door Latch!
  {
    id: 5,
    title: 'V. Counterweight',
    intro: 'A sunken brass plate wired straight to the exit. Weight seems to matter again.',
    lampOn: true,
    lampPos: { x: -1.52, y: 0.79, z: -1.04 },
    chairPos: { x: 0.25, z: 0.55 },
    chairYaw: -0.3,
    spherePos: { x: 0.25, y: 1.08, z: 0.55 },
    hasShelf: true,
    shelfCenter: { x: 1.35, z: -3.14 },
    wellPos: { x: 1.35, z: -2.98 },
    hasCage: false,
    hasLid: false,
    hasPartition: false,
    partitionBox: null,
    plateLid: null,
    plateDoor: { x: 2.05, z: 0.85 },
    hintPos: { x: 2.05, z: 0.85 },
    hintKind: 'plate',
    hintLabel: 'Weigh Down Plate',
    moodBgWarm: 0x1d1616,
    moodBgCool: 0x101829,
    moodMoon: 0xa6c6ff,
  },
  // L6: Two Places at Once — Shelf Cage + Door Plate!
  {
    id: 6,
    title: 'VI. Two Places',
    intro: 'The key wants a lift. The door wants a weight. You have just enough furniture.',
    lampOn: true,
    lampPos: { x: -1.52, y: 0.79, z: -1.04 },
    chairPos: { x: -0.25, z: 1.05 },
    chairYaw: 0.25,
    spherePos: { x: -0.25, y: 1.08, z: 1.05 },
    hasShelf: true,
    shelfCenter: { x: 1.35, z: -3.14 },
    wellPos: { x: 1.35, z: -2.98 },
    hasCage: true,
    hasLid: false,
    hasPartition: false,
    partitionBox: null,
    plateLid: null,
    plateDoor: { x: 2.0, z: 1.15 },
    hintPos: null,
    hintKind: null,
    hintLabel: '',
    moodBgWarm: 0x1b1514,
    moodBgCool: 0x0f1a29,
    moodMoon: 0x99bcff,
  },
  // L7: The Hooded Key — Plate controls the Brass Lid over the Key Cage!
  {
    id: 7,
    title: 'VII. The Hooded Key',
    intro: 'A brass lid bolted down over the cage. Look where its floor wire leads.',
    lampOn: true,
    lampPos: { x: -1.52, y: 0.79, z: -1.04 },
    chairPos: { x: 0.15, z: 0.65 },
    chairYaw: -0.45,
    spherePos: { x: 0.15, y: 1.08, z: 0.65 },
    hasShelf: true,
    shelfCenter: { x: 1.35, z: -3.14 },
    wellPos: { x: 1.35, z: -2.98 },
    hasCage: true,
    hasLid: true,
    hasPartition: false,
    partitionBox: null,
    plateLid: { x: -0.85, z: -1.95 },
    plateDoor: null,
    hintPos: null,
    hintKind: null,
    hintLabel: '',
    moodBgWarm: 0x1a141c,
    moodBgCool: 0x0c1627,
    moodMoon: 0x8db2f8,
  },
  // L8: Distant Wings — Two plates (Lid + Door), lamp starts OFF!
  {
    id: 8,
    title: 'VIII. Distant Wings',
    intro: 'Two brass plates, one restless lamp, and zero sympathy from the floorboards.',
    lampOn: false,
    lampPos: { x: -1.52, y: 0.79, z: -1.04 },
    chairPos: { x: -0.15, z: 1.45 },
    chairYaw: 0.1,
    spherePos: { x: -0.15, y: 1.08, z: 1.45 },
    hasShelf: true,
    shelfCenter: { x: 1.35, z: -3.14 },
    wellPos: { x: 1.35, z: -2.98 },
    hasCage: true,
    hasLid: true,
    hasPartition: false,
    partitionBox: null,
    plateLid: { x: -0.9, z: -2.05 },
    plateDoor: { x: 2.05, z: 1.1 },
    hintPos: null,
    hintKind: null,
    hintLabel: '',
    moodBgWarm: 0x1b141a,
    moodBgCool: 0x0a1322,
    moodMoon: 0x82aaf2,
  },
  // L9: The Partition — Wooden screen walls off the Chair! Phase it to bring the Chair out.
  {
    id: 9,
    title: 'IX. The Partition',
    intro: 'A mahogany screen stands between you and your seat. Thankfully, wood has weak opinions.',
    lampOn: false,
    lampPos: { x: -1.52, y: 0.79, z: -1.04 },
    chairPos: { x: -1.85, z: 1.65 },
    chairYaw: 0.9,
    spherePos: { x: -1.85, y: 1.08, z: 1.65 },
    hasShelf: true,
    shelfCenter: { x: 1.35, z: -3.14 },
    wellPos: { x: 1.35, z: -2.98 },
    hasCage: true,
    hasLid: true,
    hasPartition: true,
    partitionBox: { minX: -1.15, maxX: -0.78, minZ: 0.65, maxZ: 2.75 },
    plateLid: { x: 0.45, z: -1.85 },
    plateDoor: null,
    hintPos: null,
    hintKind: null,
    hintLabel: '',
    moodBgWarm: 0x1a1414,
    moodBgCool: 0x0d1523,
    moodMoon: 0x90b4f5,
  },
  // L10: The Grand Study — Partition traps Sphere, Lamp OFF, Cage Lid + Door Latch!
  {
    id: 10,
    title: 'X. The Grand Study',
    intro: 'Everything the room learned, waiting in one final arrangement.',
    lampOn: false,
    lampPos: { x: -1.52, y: 0.79, z: -1.04 },
    chairPos: { x: 0.25, z: 1.55 },
    chairYaw: -0.25,
    spherePos: { x: -1.85, y: 0.085, z: 1.75 },
    hasShelf: true,
    shelfCenter: { x: 1.35, z: -3.14 },
    wellPos: { x: 1.35, z: -2.98 },
    hasCage: true,
    hasLid: true,
    hasPartition: true,
    partitionBox: { minX: -1.15, maxX: -0.78, minZ: 0.65, maxZ: 2.75 },
    plateLid: { x: -0.75, z: -2.05 },
    plateDoor: { x: 2.05, z: 1.15 },
    hintPos: null,
    hintKind: null,
    hintLabel: '',
    moodBgWarm: 0x201518,
    moodBgCool: 0x0b1220,
    moodMoon: 0xa2beff,
  },
];

export function getLevelDef(levelIndex: number): LevelDef {
  const idx = Math.max(0, Math.min(LEVELS.length - 1, levelIndex));
  return LEVELS[idx];
}

export function createLevelState(levelIndex = 0, carry?: { totalMoves: number; totalLampToggles: number; totalElapsedSec: number }): PuzzleState {
  const def = getLevelDef(levelIndex);
  const sp = def.spherePos ?? { x: -99, y: -5, z: -99 };
  return {
    levelIndex: def.id - 1,
    lampOn: def.lampOn,
    lampX: def.lampPos.x,
    lampY: def.lampPos.y,
    lampZ: def.lampPos.z,
    chairX: def.chairPos.x,
    chairZ: def.chairPos.z,
    chairYaw: def.chairYaw,
    sphereX: sp.x,
    sphereY: sp.y,
    sphereZ: sp.z,
    holding: null,
    hasKey: false,
    keyRaised: false,
    doorOpen: false,
    lampToggles: 0,
    moveCount: 0,
    elapsedSec: 0,
    totalMoves: carry?.totalMoves ?? 0,
    totalLampToggles: carry?.totalLampToggles ?? 0,
    totalElapsedSec: carry?.totalElapsedSec ?? 0,
    discoveries: [],
    heardLines: [],
    lastLineId: null,
  };
}

export function createInitialPuzzleState(): PuzzleState {
  return createLevelState(0);
}

export function distXZ(ax: number, az: number, bx: number, bz: number): number {
  return Math.hypot(ax - bx, az - bz);
}

export function isPhasedByLamp(state: PuzzleState, x: number, z: number): boolean {
  if (!state.lampOn) return false;
  return distXZ(state.lampX, state.lampZ, x, z) <= ROOM.phaseRadius;
}

export function isShelfPhased(state: PuzzleState): boolean {
  const def = getLevelDef(state.levelIndex);
  if (!def.hasShelf) return true;
  return isPhasedByLamp(state, def.shelfCenter.x, def.shelfCenter.z);
}

export function isPartitionPhased(state: PuzzleState): boolean {
  const def = getLevelDef(state.levelIndex);
  if (!def.hasPartition || !def.partitionBox) return true;
  const cx = (def.partitionBox.minX + def.partitionBox.maxX) / 2;
  const cz = (def.partitionBox.minZ + def.partitionBox.maxZ) / 2;
  return isPhasedByLamp(state, cx, cz);
}

export function isChairPhased(state: PuzzleState): boolean {
  return isPhasedByLamp(state, state.chairX, state.chairZ);
}

export function isDoorPhased(state: PuzzleState): boolean {
  return isPhasedByLamp(state, ROOM.doorX, ROOM.doorZ);
}

export function isDeskPhased(state: PuzzleState): boolean {
  return isPhasedByLamp(state, ROOM.deskCenterX, ROOM.deskCenterZ);
}

export function isInChairUpdraft(state: PuzzleState, x: number, z: number): boolean {
  if (state.holding === 'chair') return false;
  return distXZ(state.chairX, state.chairZ, x, z) <= ROOM.updraftRadius;
}

export function isChairOverWell(state: PuzzleState): boolean {
  const def = getLevelDef(state.levelIndex);
  return (
    state.holding !== 'chair' &&
    distXZ(state.chairX, state.chairZ, def.wellPos.x, def.wellPos.z) <= ROOM.updraftRadius
  );
}

export function isPlatePressed(state: PuzzleState, plate: Point2D | null): boolean {
  if (!plate) return true;
  // Resting brass sphere presses the plate
  if (
    state.holding !== 'sphere' &&
    state.sphereY > 0 &&
    state.sphereY < 0.35 &&
    distXZ(state.sphereX, state.sphereZ, plate.x, plate.z) <= ROOM.plateRadius
  ) {
    return true;
  }
  // Placed chair presses the plate
  if (
    state.holding !== 'chair' &&
    distXZ(state.chairX, state.chairZ, plate.x, plate.z) <= ROOM.plateRadius + 0.08
  ) {
    return true;
  }
  // Floor-resting lamp presses the plate
  if (
    state.holding !== 'lamp' &&
    state.lampY < 0.35 &&
    distXZ(state.lampX, state.lampZ, plate.x, plate.z) <= ROOM.plateRadius
  ) {
    return true;
  }
  return false;
}

export function isLidOpen(state: PuzzleState): boolean {
  const def = getLevelDef(state.levelIndex);
  if (!def.hasLid) return true;
  return isPlatePressed(state, def.plateLid);
}

export function isDoorLatchOpen(state: PuzzleState): boolean {
  const def = getLevelDef(state.levelIndex);
  if (!def.plateDoor) return true;
  return isPlatePressed(state, def.plateDoor);
}

export function isPointInsideBox(x: number, z: number, b: Box2D, pad = 0.0): boolean {
  return x > b.minX - pad && x < b.maxX + pad && z > b.minZ - pad && z < b.maxZ + pad;
}

export function isPointInsideDesk(x: number, z: number, pad = 0.0): boolean {
  return isPointInsideBox(x, z, ROOM.deskBox, pad);
}

export function pushOutOfBox(x: number, z: number, b: Box2D, pad: number): Point2D {
  const dl = Math.abs(x - (b.minX - pad));
  const dr = Math.abs(b.maxX + pad - x);
  const dt = Math.abs(z - (b.minZ - pad));
  const db = Math.abs(b.maxZ + pad - z);
  const m = Math.min(dl, dr, dt, db);
  if (m === dr) return { x: b.maxX + pad, z };
  if (m === dl) return { x: b.minX - pad, z };
  if (m === db) return { x, z: b.maxZ + pad };
  return { x, z: b.minZ - pad };
}

export function clampFloorPos(
  x: number,
  z: number,
  shelfSolid: boolean,
  allowDesk = false,
  pad = 0.24,
  shelfCenter: Point2D = { x: 1.35, z: -3.14 },
  solidPartition: Box2D | null = null
): Point2D {
  let nx = Math.max(ROOM.minX, Math.min(ROOM.maxX, x));
  let nz = Math.max(-3.04, Math.min(ROOM.maxZ - 0.16, z));

  if (!allowDesk && isPointInsideDesk(nx, nz, pad)) {
    const out = pushOutOfBox(nx, nz, ROOM.deskBox, pad);
    nx = out.x;
    nz = out.z;
  }

  if (solidPartition && isPointInsideBox(nx, nz, solidPartition, pad)) {
    const out = pushOutOfBox(nx, nz, solidPartition, pad);
    nx = out.x;
    nz = out.z;
  }

  if (shelfSolid) {
    const sMinX = shelfCenter.x - 1.04;
    const sMaxX = shelfCenter.x + 1.04;
    const sMaxZ = -2.52;
    if (nx > sMinX && nx < sMaxX && nz < sMaxZ) {
      nz = sMaxZ;
    }
  }

  return { x: nx, z: nz };
}

export function updateWorldInvariants(state: PuzzleState): {
  chairEjected: boolean;
  sphereChanged: 'none' | 'drop' | 'lift';
  keyChanged: 'none' | 'drop' | 'lift';
} {
  const def = getLevelDef(state.levelIndex);
  let chairEjected = false;
  const shelfSolid = def.hasShelf && !isShelfPhased(state);
  const partSolid = def.hasPartition && !isPartitionPhased(state) ? def.partitionBox : null;

  if (shelfSolid && state.holding !== 'chair') {
    const sMinX = def.shelfCenter.x - 1.04;
    const sMaxX = def.shelfCenter.x + 1.04;
    if (state.chairX > sMinX && state.chairX < sMaxX && state.chairZ < -2.52) {
      state.chairZ = -2.28;
      chairEjected = true;
    }
  }

  if (partSolid && state.holding !== 'chair' && isPointInsideBox(state.chairX, state.chairZ, partSolid, 0.22)) {
    const out = pushOutOfBox(state.chairX, state.chairZ, partSolid, 0.26);
    state.chairX = out.x;
    state.chairZ = out.z;
    chairEjected = true;
  }

  let sphereChanged: 'none' | 'drop' | 'lift' = 'none';
  if (def.spherePos && state.holding !== 'sphere') {
    if (partSolid && isPointInsideBox(state.sphereX, state.sphereZ, partSolid, 0.12)) {
      const out = pushOutOfBox(state.sphereX, state.sphereZ, partSolid, 0.18);
      state.sphereX = out.x;
      state.sphereZ = out.z;
    }
    const shouldFloat = isInChairUpdraft(state, state.sphereX, state.sphereZ);
    const wasFloating = state.sphereY > 0.5;
    if (shouldFloat && !wasFloating) {
      state.sphereY = ROOM.sphereFloatY;
      sphereChanged = 'lift';
    } else if (!shouldFloat && wasFloating) {
      state.sphereY = isPointInsideDesk(state.sphereX, state.sphereZ, 0)
        ? ROOM.deskTopY + 0.055
        : ROOM.sphereRestY;
      sphereChanged = 'drop';
    }
  }

  let keyChanged: 'none' | 'drop' | 'lift' = 'none';
  if (!state.hasKey) {
    const openTop = !def.hasCage || isLidOpen(state);
    const shouldRaise = !def.hasCage
      ? isShelfPhased(state)
      : isShelfPhased(state) && openTop && isChairOverWell(state);
    if (shouldRaise && !state.keyRaised) {
      state.keyRaised = true;
      keyChanged = 'lift';
    } else if (!shouldRaise && state.keyRaised) {
      state.keyRaised = false;
      keyChanged = 'drop';
    }
  }

  return { chairEjected, sphereChanged, keyChanged };
}

export function toggleLamp(state: PuzzleState) {
  state.lampOn = !state.lampOn;
  state.lampToggles += 1;
  state.totalLampToggles += 1;
  return { on: state.lampOn, invariants: updateWorldInvariants(state) };
}

export function pickUpObject(state: PuzzleState, id: Exclude<HoldableId, null>) {
  const def = getLevelDef(state.levelIndex);
  if (id === 'sphere' && !def.spherePos) return { ok: false, invariants: updateWorldInvariants(state) };
  if (state.holding !== null) return { ok: false, invariants: updateWorldInvariants(state) };
  state.holding = id;
  state.moveCount += 1;
  state.totalMoves += 1;
  return { ok: true, invariants: updateWorldInvariants(state) };
}

export function dropHeldObject(state: PuzzleState, targetX: number, targetZ: number) {
  const def = getLevelDef(state.levelIndex);
  const held = state.holding;
  if (!held) return { dropped: null, invariants: updateWorldInvariants(state) };

  const shelfSolid = def.hasShelf && !isShelfPhased(state);
  const partSolid = def.hasPartition && !isPartitionPhased(state) ? def.partitionBox : null;
  let onWell = false;
  let onDesk = false;

  if (held === 'lamp') {
    if (isPointInsideDesk(targetX, targetZ, 0.04)) {
      state.lampX = Math.max(ROOM.deskBox.minX + 0.25, Math.min(ROOM.deskBox.maxX - 0.25, targetX));
      state.lampZ = Math.max(ROOM.deskBox.minZ + 0.25, Math.min(ROOM.deskBox.maxZ - 0.25, targetZ));
      state.lampY = ROOM.deskTopY;
      onDesk = true;
    } else {
      const clamped = clampFloorPos(targetX, targetZ, shelfSolid, false, 0.22, def.shelfCenter, partSolid);
      state.lampX = clamped.x;
      state.lampZ = clamped.z;
      state.lampY = 0;
    }
  } else if (held === 'chair') {
    if (!shelfSolid && def.hasCage && distXZ(targetX, targetZ, def.wellPos.x, def.wellPos.z) <= 0.78) {
      state.chairX = def.wellPos.x;
      state.chairZ = def.wellPos.z;
      state.chairYaw = 0;
      onWell = true;
    } else {
      const clamped = clampFloorPos(targetX, targetZ, shelfSolid, false, 0.26, def.shelfCenter, partSolid);
      state.chairX = clamped.x;
      state.chairZ = clamped.z;
    }
  } else if (held === 'sphere') {
    if (isPointInsideDesk(targetX, targetZ, 0.0)) {
      state.sphereX = targetX;
      state.sphereZ = targetZ;
      state.sphereY = ROOM.deskTopY + 0.055;
      onDesk = true;
    } else {
      const clamped = clampFloorPos(targetX, targetZ, shelfSolid, false, 0.14, def.shelfCenter, partSolid);
      state.sphereX = clamped.x;
      state.sphereZ = clamped.z;
      state.sphereY = isInChairUpdraft(state, clamped.x, clamped.z)
        ? ROOM.sphereFloatY
        : ROOM.sphereRestY;
    }
  }

  state.holding = null;
  const invariants = updateWorldInvariants(state);
  return { dropped: held, onWell, onDesk, invariants };
}

export function interactKey(state: PuzzleState): 'taken' | 'hidden' | 'trapped_lid' | 'trapped_in_well' {
  const def = getLevelDef(state.levelIndex);
  if (state.hasKey) return 'hidden';
  if (!isShelfPhased(state)) return 'hidden';
  if (def.hasLid && !isLidOpen(state)) return 'trapped_lid';
  if (def.hasCage && !state.keyRaised) return 'trapped_in_well';
  state.hasKey = true;
  return 'taken';
}

export function interactDoor(
  state: PuzzleState
): 'opened' | 'locked_solid' | 'locked_phased' | 'locked_latch' {
  if (state.doorOpen) return 'opened';
  if (!state.hasKey) {
    return isDoorPhased(state) ? 'locked_phased' : 'locked_solid';
  }
  if (!isDoorLatchOpen(state)) {
    return 'locked_latch';
  }
  state.doorOpen = true;
  return 'opened';
}

export interface DialogueEntry {
  id: string;
  speaker: 'Narrator' | 'Chair';
  text: string;
}

export function selectReactiveLine(state: PuzzleState, pool: DialogueEntry[]): DialogueEntry | null {
  if (pool.length === 0) return null;
  const unheard = pool.filter((l) => !state.heardLines.includes(l.id) && l.id !== state.lastLineId);
  const candidates = unheard.length > 0 ? unheard : pool.filter((l) => l.id !== state.lastLineId);
  const chosen = candidates.length > 0 ? candidates[0] : pool[0];
  if (!state.heardLines.includes(chosen.id)) state.heardLines.push(chosen.id);
  state.lastLineId = chosen.id;
  return chosen;
}

export function recordDiscovery(state: PuzzleState, id: string): boolean {
  if (state.discoveries.includes(id)) return false;
  state.discoveries.push(id);
  return true;
}
