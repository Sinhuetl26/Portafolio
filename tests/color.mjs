import test from "node:test";
import assert from "node:assert/strict";
import { hsv } from "../data/hsv.ts";
for (const [input, expected] of [
  [
    [64, 128, 192],
    [210, 67, 75],
  ],
  [
    [0, 0, 0],
    [0, 0, 0],
  ],
  [
    [255, 255, 255],
    [0, 0, 100],
  ],
  [
    [255, 0, 0],
    [0, 100, 100],
  ],
  [
    [0, 255, 0],
    [120, 100, 100],
  ],
  [
    [255, 0, 255],
    [300, 100, 100],
  ],
])
  test("RGB " + input, () => assert.deepEqual(hsv(input), expected));
