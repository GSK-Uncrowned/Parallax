export type HoldableId = 'lamp' | 'chair' | 'sphere' | null;
export type GameMode = 'title' | 'playing' | 'paused' | 'gameover';

export interface PuzzleState {
  lampOn: boolean;
  lampX: number;
  lampY: number;
  lampZ: number;
  chairX: number;
  chairZ: number;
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
  readonly deskCenterX: number;
  readonly deskCenterZ: number;
  readonly deskTopY: number;
  readonly deskBox: { minX: number; maxX: number; minZ: number; maxZ: number };
  readonly shelfCenterX: number;
  readonly shelfCenterZ: number;
  readonly shelfWellX: number;
  readonly shelfWellZ: number;
  readonly shelfEjectZ: number;
  readonly doorX: number;
  readonly doorZ: number;
  readonly lampDefaultX: number;
  readonly lampDefaultY: number;
  readonly lampDefaultZ: number;
  readonly chairDefaultX: number;
  readonly chairDefaultZ: number;
  readonly sphereRestY: number;
  readonly sphereFloatY: number;
  readonly chairSeatTopY: number;
}

export const ROOM: RoomConstants = {
  minX: -2.68,
  maxX: 2.68,
  minZ: -2.92,
  maxZ: 2.95,
  phaseRadius: 2.05,
  updraftRadius: 0.62,
  deskCenterX: -1.90,
  deskCenterZ: -0.98,
  deskTopY: 0.79,
  deskBox: { minX: -2.95, maxX: -0.95, minZ: -1.78, maxZ: -0.18 },
  shelfCenterX: 1.35,
  shelfCenterZ: -3.14,
  shelfWellX: 1.35,
  shelfWellZ: -2.98,
  shelfEjectZ: -2.28,
  doorX: 3.16,
  doorZ: -0.60,
  lampDefaultX: -1.52,
  lampDefaultY: 0.79,
  lampDefaultZ: -1.04,
  chairDefaultX: 0.25,
  chairDefaultZ: -0.65,
  sphereRestY: 0.085,
  sphereFloatY: 1.08,
  chairSeatTopY: 0.50,
};

export function createInitialPuzzleState(): PuzzleState {
  return {
    lampOn: true,
    lampX: ROOM.lampDefaultX,
    lampY: ROOM.lampDefaultY,
    lampZ: ROOM.lampDefaultZ,
    chairX: ROOM.chairDefaultX,
    chairZ: ROOM.chairDefaultZ,
    sphereX: ROOM.chairDefaultX,
    sphereY: ROOM.sphereFloatY,
    sphereZ: ROOM.chairDefaultZ,
    holding: null,
    hasKey: false,
    keyRaised: false,
    doorOpen: false,
    lampToggles: 0,
    moveCount: 0,
    elapsedSec: 0,
    discoveries: [],
    heardLines: [],
    lastLineId: null,
  };
}

export function distXZ(ax: number, az: number, bx: number, bz: number): number {
  return Math.hypot(ax - bx, az - bz);
}

/** Consistent Lamp Phase Light rule: any wood inside lampOn radius phases ghostly & pass-through. */
export function isPhasedByLamp(state: PuzzleState, x: number, z: number): boolean {
  if (!state.lampOn) return false;
  return distXZ(state.lampX, state.lampZ, x, z) <= ROOM.phaseRadius;
}

export function isShelfPhased(state: PuzzleState): boolean {
  return isPhasedByLamp(state, ROOM.shelfCenterX, ROOM.shelfCenterZ);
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

/** Consistent Chair Updraft rule: burgundy velvet seat is fabric (never fades) and lifts loose brass straight above it. */
export function isInChairUpdraft(state: PuzzleState, x: number, z: number): boolean {
  if (state.holding === 'chair') return false;
  return distXZ(state.chairX, state.chairZ, x, z) <= ROOM.updraftRadius;
}

export function isChairOverWell(state: PuzzleState): boolean {
  return (
    state.holding !== 'chair' &&
    distXZ(state.chairX, state.chairZ, ROOM.shelfWellX, ROOM.shelfWellZ) <= ROOM.updraftRadius
  );
}

export function isPointInsideDesk(x: number, z: number, pad = 0.0): boolean {
  const d = ROOM.deskBox;
  return x > d.minX - pad && x < d.maxX + pad && z > d.minZ - pad && z < d.maxZ + pad;
}

export function clampFloorPos(
  x: number,
  z: number,
  shelfSolid: boolean,
  allowDesk = false,
  pad = 0.24
): { x: number; z: number } {
  let nx = Math.max(ROOM.minX, Math.min(ROOM.maxX, x));
  let nz = Math.max(-3.04, Math.min(ROOM.maxZ - 0.16, z));

  if (!allowDesk && isPointInsideDesk(nx, nz, pad)) {
    const d = ROOM.deskBox;
    const dl = Math.abs(nx - (d.minX - pad));
    const dr = Math.abs(d.maxX + pad - nx);
    const dt = Math.abs(nz - (d.minZ - pad));
    const db = Math.abs(d.maxZ + pad - nz);
    const m = Math.min(dl, dr, dt, db);
    if (m === dr) nx = d.maxX + pad;
    else if (m === dl) nx = d.minX - pad;
    else if (m === db) nz = d.maxZ + pad;
    else nz = d.minZ - pad;
  }

  if (shelfSolid) {
    const sMinX = ROOM.shelfCenterX - 1.04;
    const sMaxX = ROOM.shelfCenterX + 1.04;
    const sMaxZ = -2.52;
    if (nx > sMinX && nx < sMaxX && nz < sMaxZ) {
      nz = sMaxZ;
    }
  }

  return { x: nx, z: nz };
}

/** Reconcile dependent object properties (no soft locks!). */
export function updateWorldInvariants(state: PuzzleState): { chairEjected: boolean; sphereChanged: 'none' | 'drop' | 'lift'; keyChanged: 'none' | 'drop' | 'lift' } {
  let chairEjected = false;
  const shelfSolid = !isShelfPhased(state);

  // If bookshelf returns solid while chair is tucked inside it, gently eject chair forward (no soft lock!)
  if (shelfSolid && state.holding !== 'chair') {
    const sMinX = ROOM.shelfCenterX - 1.04;
    const sMaxX = ROOM.shelfCenterX + 1.04;
    if (state.chairX > sMinX && state.chairX < sMaxX && state.chairZ < -2.52) {
      state.chairZ = ROOM.shelfEjectZ;
      chairEjected = true;
    }
  }

  // Brass sphere follows chair updraft consistently (when not held)
  let sphereChanged: 'none' | 'drop' | 'lift' = 'none';
  if (state.holding !== 'sphere') {
    const shouldFloat = isInChairUpdraft(state, state.sphereX, state.sphereZ);
    const wasFloating = state.sphereY > 0.5;
    if (shouldFloat && !wasFloating) {
      state.sphereY = ROOM.sphereFloatY;
      sphereChanged = 'lift';
    } else if (!shouldFloat && wasFloating) {
      state.sphereY = isPointInsideDesk(state.sphereX, state.sphereZ, 0) ? ROOM.deskTopY + 0.055 : ROOM.sphereRestY;
      sphereChanged = 'drop';
    }
  }

  // Brass key inside the bookshelf's brass well rises whenever the chair sits over the well
  let keyChanged: 'none' | 'drop' | 'lift' = 'none';
  if (!state.hasKey) {
    const shouldRaise = isChairOverWell(state) && isShelfPhased(state);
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

export function toggleLamp(state: PuzzleState): { on: boolean; invariants: ReturnType<typeof updateWorldInvariants> } {
  state.lampOn = !state.lampOn;
  state.lampToggles += 1;
  const invariants = updateWorldInvariants(state);
  return { on: state.lampOn, invariants };
}

export function pickUpObject(state: PuzzleState, id: Exclude<HoldableId, null>): { ok: boolean; invariants: ReturnType<typeof updateWorldInvariants> } {
  if (state.holding !== null) return { ok: false, invariants: updateWorldInvariants(state) };
  state.holding = id;
  state.moveCount += 1;
  return { ok: true, invariants: updateWorldInvariants(state) };
}

export function dropHeldObject(
  state: PuzzleState,
  targetX: number,
  targetZ: number
): { dropped: HoldableId; onWell?: boolean; onDesk?: boolean; invariants: ReturnType<typeof updateWorldInvariants> } {
  const held = state.holding;
  if (!held) return { dropped: null, invariants: updateWorldInvariants(state) };

  const shelfSolid = !isShelfPhased(state);
  let onWell = false;
  let onDesk = false;

  if (held === 'lamp') {
    const onDeskArea = isPointInsideDesk(targetX, targetZ, 0.02);
    if (onDeskArea) {
      state.lampX = Math.max(ROOM.deskBox.minX + 0.25, Math.min(ROOM.deskBox.maxX - 0.25, targetX));
      state.lampZ = Math.max(ROOM.deskBox.minZ + 0.25, Math.min(ROOM.deskBox.maxZ - 0.25, targetZ));
      state.lampY = ROOM.deskTopY;
      onDesk = true;
    } else {
      const clamped = clampFloorPos(targetX, targetZ, shelfSolid, false, 0.20);
      state.lampX = clamped.x;
      state.lampZ = clamped.z;
      state.lampY = 0;
    }
  } else if (held === 'chair') {
    if (!shelfSolid && distXZ(targetX, targetZ, ROOM.shelfWellX, ROOM.shelfWellZ) <= 0.78) {
      state.chairX = ROOM.shelfWellX;
      state.chairZ = ROOM.shelfWellZ;
      onWell = true;
    } else {
      const clamped = clampFloorPos(targetX, targetZ, shelfSolid, false, 0.26);
      state.chairX = clamped.x;
      state.chairZ = clamped.z;
    }
  } else if (held === 'sphere') {
    const onDeskArea = isPointInsideDesk(targetX, targetZ, 0.0);
    if (onDeskArea) {
      state.sphereX = targetX;
      state.sphereZ = targetZ;
      state.sphereY = ROOM.deskTopY + 0.055;
      onDesk = true;
    } else {
      const clamped = clampFloorPos(targetX, targetZ, shelfSolid, false, 0.14);
      state.sphereX = clamped.x;
      state.sphereZ = clamped.z;
      state.sphereY = isInChairUpdraft(state, clamped.x, clamped.z) ? ROOM.sphereFloatY : ROOM.sphereRestY;
    }
  }

  state.holding = null;
  const invariants = updateWorldInvariants(state);
  return { dropped: held, onWell, onDesk, invariants };
}

export function interactKey(state: PuzzleState): 'taken' | 'hidden' | 'trapped_in_well' {
  if (state.hasKey) return 'hidden';
  if (!isShelfPhased(state)) return 'hidden';
  if (!state.keyRaised) return 'trapped_in_well';
  state.hasKey = true;
  return 'taken';
}

export function interactDoor(state: PuzzleState): 'opened' | 'locked_solid' | 'locked_phased' {
  if (state.doorOpen) return 'opened';
  if (!state.hasKey) {
    return isDoorPhased(state) ? 'locked_phased' : 'locked_solid';
  }
  state.doorOpen = true;
  return 'opened';
}

/** Reactive memory-backed dialogue picker: never repeats immediately, prefers unheard lines. */
export interface DialogueEntry {
  id: string;
  speaker: 'Narrator' | 'Chair';
  text: string;
}

export function selectReactiveLine(
  state: PuzzleState,
  pool: DialogueEntry[]
): DialogueEntry | null {
  if (pool.length === 0) return null;
  // Prefer unheard lines first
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
