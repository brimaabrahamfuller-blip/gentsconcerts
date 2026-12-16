const test = require('node:test');
const assert = require('node:assert/strict');
const { getEventsFromResponse, getEventListState } = require('../utils/eventState');

test('reports loading while the request is in progress', () => {
  assert.equal(getEventListState({ loading: true, events: [] }), 'loading');
});

test('normalizes a successful API response with events', () => {
  const events = [{ _id: 'event-1', title: 'Liberia Music Night' }];
  assert.deepEqual(getEventsFromResponse({ success: true, data: events }), events);
  assert.equal(getEventListState({ loading: false, events }), 'ready');
});

test('reports an empty result when a successful response has no events', () => {
  assert.deepEqual(getEventsFromResponse({ success: true, data: [] }), []);
  assert.equal(getEventListState({ loading: false, events: [] }), 'empty');
});

test('reports an error for failed or malformed responses', () => {
  assert.deepEqual(getEventsFromResponse({ success: false, data: [] }), []);
  assert.deepEqual(getEventsFromResponse({ success: true }), []);
  assert.equal(getEventListState({ loading: false, events: [], error: true }), 'error');
});
