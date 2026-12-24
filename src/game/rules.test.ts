import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LEVELS,
  createLevelState,
  isShelfPhased,
  isPartitionPhased,
  isLidOpen,
  isDoorLatchOpen,
  toggleLamp,
  pickUpObject,
  dropHeldObject,
  interactKey,
  interactDoor,
  selectReactiveLine,
  recordDiscovery,
} from './rules';

test('all 10 levels are defined and solvable start-to-finish', () => {
  assert.equal(LEVELS.length, 10);

  // Level 1: Easy lamp-phase onboarding (uncaged key!)
  {
    const s = createLevelState(0);
    assert.equal(interactKey(s), 'hidden');
    pickUpObject(s, 'lamp');
    dropHeldObject(s, 1.35, -1.95);
    assert.equal(isShelfPhased(s), true);
    assert.equal(interactKey(s), 'taken');
    assert.equal(interactDoor(s), 'opened');
  }

  // Level 2: Easy chair-updraft onboarding (no bookshelf!)
  {
    const s = createLevelState(1);
    assert.equal(interactKey(s), 'trapped_in_well');
    pickUpObject(s, 'chair');
    dropHeldObject(s, 1.35, -2.45);
    assert.equal(interactKey(s), 'taken');
    assert.equal(interactDoor(s), 'opened');
  }

  // Level 3: First synthesis (lamp + chair)
  {
    const s = createLevelState(2);
    pickUpObject(s, 'lamp');
    dropHeldObject(s, 1.35, -1.95);
    assert.equal(interactKey(s), 'trapped_in_well');
    pickUpObject(s, 'chair');
    dropHeldObject(s, 1.35, -2.98);
    assert.equal(interactKey(s), 'taken');
    assert.equal(interactDoor(s), 'opened');
  }

  // Level 4: Cold moonlight (lamp starts off!)
  {
    const s = createLevelState(3);
    assert.equal(s.lampOn, false);
    toggleLamp(s);
    pickUpObject(s, 'lamp');
    dropHeldObject(s, 1.35, -1.95);
    pickUpObject(s, 'chair');
    dropHeldObject(s, 1.35, -2.98);
    assert.equal(interactKey(s), 'taken');
    assert.equal(interactDoor(s), 'opened');
  }

  // Level 5: Counterweight (door plate + uncaged key)
  {
    const s = createLevelState(4);
    const pDoor = LEVELS[4].plateDoor!;
    pickUpObject(s, 'lamp');
    dropHeldObject(s, 1.35, -1.95);
    assert.equal(interactKey(s), 'taken');
    assert.equal(interactDoor(s), 'locked_latch');
    pickUpObject(s, 'sphere');
    dropHeldObject(s, pDoor.x, pDoor.z);
    assert.equal(isDoorLatchOpen(s), true);
    assert.equal(interactDoor(s), 'opened');
  }

  // Level 6: Two places (caged key + door plate)
  {
    const s = createLevelState(5);
    const pDoor = LEVELS[5].plateDoor!;
    pickUpObject(s, 'lamp');
    dropHeldObject(s, 1.35, -1.95);
    pickUpObject(s, 'chair');
    dropHeldObject(s, 1.35, -2.98);
    assert.equal(interactKey(s), 'taken');
    assert.equal(interactDoor(s), 'locked_latch');
    pickUpObject(s, 'chair');
    dropHeldObject(s, pDoor.x, pDoor.z);
    assert.equal(interactDoor(s), 'opened');
  }

  // Level 7: Hooded key (plate opens cage lid!)
  {
    const s = createLevelState(6);
    const pLid = LEVELS[6].plateLid!;
    pickUpObject(s, 'lamp');
    dropHeldObject(s, 1.35, -1.95);
    assert.equal(interactKey(s), 'trapped_lid');
    pickUpObject(s, 'sphere');
    dropHeldObject(s, pLid.x, pLid.z);
    assert.equal(isLidOpen(s), true);
    assert.equal(interactKey(s), 'trapped_in_well');
    pickUpObject(s, 'chair');
    dropHeldObject(s, 1.35, -2.98);
    assert.equal(interactKey(s), 'taken');
    assert.equal(interactDoor(s), 'opened');
  }

  // Level 8: Distant wings (two plates + lamp starts OFF!)
  {
    const s = createLevelState(7);
    const pLid = LEVELS[7].plateLid!;
    const pDoor = LEVELS[7].plateDoor!;
    toggleLamp(s);
    pickUpObject(s, 'sphere');
    dropHeldObject(s, pLid.x, pLid.z);
    pickUpObject(s, 'lamp');
    dropHeldObject(s, 1.35, -1.95);
    pickUpObject(s, 'chair');
    dropHeldObject(s, 1.35, -2.98);
    assert.equal(interactKey(s), 'taken');
    assert.equal(interactDoor(s), 'locked_latch');
    pickUpObject(s, 'chair');
    dropHeldObject(s, pDoor.x, pDoor.z);
    assert.equal(interactDoor(s), 'opened');
  }

  // Level 9: The Partition (phase screen to free chair + lid plate!)
  {
    const s = createLevelState(8);
    const pLid = LEVELS[8].plateLid!;
    toggleLamp(s);
    pickUpObject(s, 'lamp');
    dropHeldObject(s, -0.9, 1.5);
    assert.equal(isPartitionPhased(s), true);
    pickUpObject(s, 'sphere');
    dropHeldObject(s, pLid.x, pLid.z);
    pickUpObject(s, 'lamp');
    dropHeldObject(s, 1.35, -1.95);
    pickUpObject(s, 'chair');
    dropHeldObject(s, 1.35, -2.98);
    assert.equal(interactKey(s), 'taken');
    assert.equal(interactDoor(s), 'opened');
  }

  // Level 10: The Grand Study (all rules together!)
  {
    const s = createLevelState(9);
    const pLid = LEVELS[9].plateLid!;
    const pDoor = LEVELS[9].plateDoor!;
    toggleLamp(s);
    pickUpObject(s, 'lamp');
    dropHeldObject(s, -0.9, 1.5);
    assert.equal(isPartitionPhased(s), true);
    pickUpObject(s, 'sphere');
    dropHeldObject(s, pLid.x, pLid.z);
    assert.equal(isLidOpen(s), true);
    pickUpObject(s, 'lamp');
    dropHeldObject(s, 1.35, -1.95);
    pickUpObject(s, 'chair');
    dropHeldObject(s, 1.35, -2.98);
    assert.equal(interactKey(s), 'taken');
    assert.equal(interactDoor(s), 'locked_latch');
    pickUpObject(s, 'chair');
    dropHeldObject(s, pDoor.x, pDoor.z);
    assert.equal(interactDoor(s), 'opened');
  }
});

test('no soft locks when turning lamp off inside shelf or partition', () => {
  // Bookshelf ejection
  const s = createLevelState(2);
  pickUpObject(s, 'lamp');
  dropHeldObject(s, 1.35, -1.95);
  pickUpObject(s, 'chair');
  dropHeldObject(s, 1.35, -2.98);
  const off = toggleLamp(s);
  assert.equal(off.invariants.chairEjected, true);
  assert.equal(s.keyRaised, false);

  // Partition ejection
  const s9 = createLevelState(8);
  toggleLamp(s9);
  pickUpObject(s9, 'lamp');
  dropHeldObject(s9, -0.9, 1.5);
  pickUpObject(s9, 'chair');
  dropHeldObject(s9, -0.95, 1.5);
  const off9 = toggleLamp(s9);
  assert.equal(off9.invariants.chairEjected, true);
});

test('dialogue memory avoids immediate repeats and sphere lifts cleanly off plate', () => {
  const s = createLevelState(4);
  const pDoor = LEVELS[4].plateDoor!;
  pickUpObject(s, 'sphere');
  dropHeldObject(s, pDoor.x, pDoor.z);
  assert.equal(isDoorLatchOpen(s), true);
  // Moving chair right over the sphere lifts it off the plate, releasing the latch!
  pickUpObject(s, 'chair');
  const res = dropHeldObject(s, pDoor.x, pDoor.z);
  // Chair itself still weighs the plate down; moving chair away leaves sphere floating above it
  assert.equal(res.invariants.sphereChanged, 'lift');

  const pool = [
    { id: 'x', speaker: 'Narrator' as const, text: 'X' },
    { id: 'y', speaker: 'Chair' as const, text: 'Y' },
  ];
  assert.equal(selectReactiveLine(s, pool)?.id, 'x');
  assert.equal(selectReactiveLine(s, pool)?.id, 'y');
  assert.equal(selectReactiveLine(s, pool)?.id, 'x');
  assert.equal(recordDiscovery(s, 'd1'), true);
  assert.equal(recordDiscovery(s, 'd1'), false);
});
