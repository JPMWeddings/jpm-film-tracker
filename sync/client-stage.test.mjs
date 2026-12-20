import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clientStage } from './client-stage.mjs';

const today = '2026-12-19';

test('before the wedding, stay at -1 even if Post Stage is already set', () => {
  assert.equal(clientStage({ weddingDate: '2026-12-20', today, weddingStage: 'Booked', postStage: 'Ingest' }), -1);
  assert.equal(clientStage({ weddingDate: '2026-12-20', today, weddingStage: 'Booked', postStage: null }), -1);
  assert.equal(clientStage({ weddingDate: '2026-12-20', today, weddingStage: 'Delivered', postStage: null }), -1);
});

test('on the wedding day with no Post Stage, stay at -1 (do not assume footage is secured)', () => {
  assert.equal(clientStage({ weddingDate: '2026-12-19', today, weddingStage: 'Booked', postStage: null }), -1);
  assert.equal(clientStage({ weddingDate: '2026-12-19', today, weddingStage: 'Booked', postStage: undefined }), -1);
});

test('after the wedding with no Post Stage, stay at -1', () => {
  assert.equal(clientStage({ weddingDate: '2026-12-18', today, weddingStage: 'Booked', postStage: null }), -1);
});

test('Post Stage Ingest or higher sets the matching client stage once the wedding date has arrived', () => {
  assert.equal(clientStage({ weddingDate: '2026-12-19', today, weddingStage: 'Booked', postStage: 'Ingest' }), 0);
  assert.equal(clientStage({ weddingDate: '2026-12-18', today, weddingStage: 'Booked', postStage: 'Culling' }), 1);
  assert.equal(clientStage({ weddingDate: '2026-12-18', today, weddingStage: 'Booked', postStage: 'Color' }), 4);
  assert.equal(clientStage({ weddingDate: '2026-12-18', today, weddingStage: 'Booked', postStage: 'Delivered' }), 6);
});

test('Weddings Stage Delivered or Complete is stage 6 even without a Post Stage', () => {
  assert.equal(clientStage({ weddingDate: '2026-12-19', today, weddingStage: 'Delivered', postStage: null }), 6);
  assert.equal(clientStage({ weddingDate: '2026-12-18', today, weddingStage: 'Complete', postStage: null }), 6);
});

test('no wedding date and no Post Stage stays at -1', () => {
  assert.equal(clientStage({ weddingDate: null, today, weddingStage: 'Booked', postStage: null }), -1);
});

test('unknown Post Stage does not advance to Footage secured', () => {
  assert.equal(clientStage({ weddingDate: '2026-12-19', today, weddingStage: 'Booked', postStage: 'Waiting' }), -1);
});
