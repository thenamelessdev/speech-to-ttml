import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeLines } from '../src/makesLines.ts';

const chunks = (...words) => words.map((text, index) => ({ text, timestamp: [index, index + 1] }));

test('preserves lines and skips extra recognized words', () => {
  const result = makeLines(chunks('take', 'your', 'time', 'extra', 'nothing', 'feels', 'right'), 'Take your time\n\nNothing  feels right');
  assert.deepEqual(result.map((line) => line.text), ['Take your time', '', 'Nothing  feels right']);
  assert.deepEqual(result[2]?.words.map((word) => word.timestamp), [[4, 5], [5, 6], [6, 7]]);
});

test('marks missing words without shifting later matches', () => {
  const result = makeLines(chunks('walk', 'through', 'fire', 'again'), 'Walk through the fire\nagain');
  assert.equal(result[0]?.words[2]?.timestamp, null);
  assert.deepEqual(result[1]?.words[0]?.timestamp, [3, 4]);
});

test('matches punctuation and Unicode while preserving lyric text', () => {
  const result = makeLines(chunks('SZIA', 'hogy', 'vagy'), 'Szia, hogy vagy?');
  assert.equal(result[0]?.text, 'Szia, hogy vagy?');
  assert.deepEqual(result[0]?.words.map((word) => word.timestamp), [[0, 1], [1, 2], [2, 3]]);
  assert.deepEqual(makeLines(chunks('tűz'), 'TŰZ!')[0]?.words[0]?.timestamp, [0, 1]);
});

test('aligns repeated choruses in order', () => {
  const result = makeLines(chunks('sing', 'again', 'noise', 'sing', 'again'), 'Sing again\nSing again');
  assert.deepEqual(result[0]?.words[0]?.timestamp, [0, 1]);
  assert.deepEqual(result[1]?.words[0]?.timestamp, [3, 4]);
});
