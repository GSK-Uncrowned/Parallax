import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ROOM,
  createInitialPuzzleState,
  isShelfPhased,
  isDoorPhased,
  isDeskPhased,
  isChairPhased,
  toggleLamp,
  pickUpObject,
  dropHeldObject,
  interactKey,
  interactDoor,
  selectReactiveLine,
  recordDiscovery,
} from './rules';

test('lamp phases nearby wood consistently everywhere and metal stays solid', () => {
  const s = createInitialPuzzleState();
  // On spawn, lamp sits lit on desk -> desk is phased, shelf and door are solid
  assert.equal(isDeskPhased(s), true);
  assert.equal(isShelfPhased(s), false);
  assert.equal(isDoorPhased(s), false);

  // Turning lamp off stops phasing immediately
  toggleLamp(s);
  assert.equal(isDeskPhased(s), false);

  // Moving lit lamp near door phases door wood (still locked without key!)
  toggleLamp(s);
  assert.equal(pickUpObject(s, 'lamp').ok, true);
  dropHeldObject(s, 2.35, ROOM.doorZ);
  assert.equal(isDoorPhased(s), true);
  assert.equal(interactDoor(s), 'locked_phased');

  // Moving lit lamp near chair phases chair wood
  pickUpObject(s, 'lamp');
  dropHeldObject(s, s.chairX + 0.4, s.chairZ);
  assert.equal(isChairPhased(s), true);
});

test('chair updraft lifts and drops brass sphere consistently', () => {
  const s = createInitialPuzzleState();
  assert.ok(s.sphereY > 0.9, 'Sphere begins hovering above chair cushion');

  // Lift chair away -> sphere drops immediately!
  const pick = pickUpObject(s, 'chair');
  assert.equal(pick.invariants.sphereChanged, 'drop');
  assert.equal(s.sphereY, ROOM.sphereRestY);
  dropHeldObject(s, -0.6, 1.2);

  // Move chair back under sphere -> sphere rises again!
  pickUpObject(s, 'chair');
  const res2 = dropHeldObject(s, s.sphereX, s.sphereZ);
  assert.equal(res2.invariants.sphereChanged, 'lift');
  assert.equal(s.sphereY, ROOM.sphereFloatY);
});

test('full new solution completes cleanly start to finish', () => {
  const s = createInitialPuzzleState();

  // Key hidden while bookshelf is solid
  assert.equal(interactKey(s), 'hidden');
  assert.equal(interactDoor(s), 'locked_solid');

  // 1. Carry lit lamp to bookshelf -> bookshelf phases, key is visible yet trapped in brass well
  pickUpObject(s, 'lamp');
  dropHeldObject(s, 1.35, -1.95);
  assert.equal(isShelfPhased(s), true);
  assert.equal(interactKey(s), 'trapped_in_well');

  // 2. Carry chair into phased bookshelf over brass well -> key rises!
  pickUpObject(s, 'chair');
  const place = dropHeldObject(s, ROOM.shelfWellX, ROOM.shelfWellZ);
  assert.equal(place.onWell, true);
  assert.equal(s.keyRaised, true);

  // 3. Take raised brass key
  assert.equal(interactKey(s), 'taken');
  assert.equal(s.hasKey, true);

  // 4. Open study door
  assert.equal(interactDoor(s), 'opened');
  assert.equal(s.doorOpen, true);
});

test('removing lamp while chair is inside bookshelf ejects chair safely (no soft lock)', () => {
  const s = createInitialPuzzleState();
  pickUpObject(s, 'lamp');
  dropHeldObject(s, 1.35, -1.95);
  pickUpObject(s, 'chair');
  dropHeldObject(s, ROOM.shelfWellX, ROOM.shelfWellZ);
  assert.equal(s.keyRaised, true);

  // Turn lamp off -> bookshelf becomes solid, chair ejects cleanly, key drops back into well
  const off = toggleLamp(s);
  assert.equal(off.invariants.chairEjected, true);
  assert.ok(s.chairZ >= ROOM.shelfEjectZ - 0.01);
  assert.equal(s.keyRaised, false);

  // Can redo cleanly with zero soft lock
  toggleLamp(s);
  assert.equal(isShelfPhased(s), true);
  pickUpObject(s, 'chair');
  dropHeldObject(s, ROOM.shelfWellX, ROOM.shelfWellZ);
  assert.equal(s.keyRaised, true);
  assert.equal(interactKey(s), 'taken');
});

test('memory dialogue never repeats immediately and remembers heard lines', () => {
  const s = createInitialPuzzleState();
  const pool = [
    { id: 'a', speaker: 'Narrator' as const, text: 'Line A' },
    { id: 'b', speaker: 'Chair' as const, text: 'Line B' },
  ];
  const l1 = selectReactiveLine(s, pool);
  const l2 = selectReactiveLine(s, pool);
  assert.equal(l1?.id, 'a');
  assert.equal(l2?.id, 'b');
  assert.equal(s.heardLines.length, 2);

  // Third call never immediately repeats 'b'
  const l3 = selectReactiveLine(s, pool);
  assert.equal(l3?.id, 'a');

  // Discoveries track once
  assert.equal(recordDiscovery(s, 'saw_phase_door'), true);
  assert.equal(recordDiscovery(s, 'saw_phase_door'), false);
});
