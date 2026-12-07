import assert from 'node:assert/strict';
import test from 'node:test';
import { inventoryForecast, rankPassages } from '../src/demo-models.js';
import { productionOrigin, publicPaths } from '../src/site-config.js';

test('forecasts expose the buffer and change the order when demand or lead time changes', () => {
  const typical = inventoryForecast('typical', 3);
  assert.equal(typical.central, 114);
  assert.equal(typical.reorder, 146);
  assert.equal(inventoryForecast('quiet', 2).reorder, 0);
  assert.ok(inventoryForecast('busy', 3).reorder > typical.reorder);
  assert.ok(inventoryForecast('typical', 6).reorder > typical.reorder);
  assert.ok(typical.low < typical.central && typical.central < typical.high);
  assert.throws(() => inventoryForecast('toString', 3), RangeError);
  assert.throws(() => inventoryForecast('typical', 0), RangeError);
});

test('sample retrieval ranks cited headings ahead of text and ignores unmatched questions', () => {
  const a = {
    title: 'Warehouse record',
    reference: 'Note',
    text: 'The supplier advised that the delivery was late.',
  };
  const b = {
    title: 'Supplier follow-up',
    reference: 'Late deliveries',
    text: 'Confirm the new arrival date.',
  };
  assert.deepEqual(rankPassages([a, b], 'What do I do about late deliveries?'), [b, a]);
  assert.deepEqual(rankPassages([a, b], '<img src=x onerror=alert(1)>'), []);
  assert.deepEqual(rankPassages([a, b], ' and the '), []);
});

test('publishing metadata is conditional on an HTTPS origin and excludes the error document', () => {
  assert.equal(productionOrigin('https://example.test/'), 'https://example.test');
  for (const input of [
    undefined,
    'example.test',
    'http://example.test',
    'https://example.test/docs',
    'https://user@example.test',
    'https://example.test/?q=1',
  ]) {
    assert.equal(productionOrigin(input), '');
  }
  assert.ok(publicPaths.includes('/privacy/'));
  assert.ok(!publicPaths.includes('/404.html'));
});
