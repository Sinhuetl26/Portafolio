export function hsv([r, g, b]: number[]) {
  const high = Math.max(r, g, b),
    delta = high - Math.min(r, g, b);
  let sector = 0;
  if (delta)
    sector =
      high === r
        ? (g - b) / delta
        : high === g
          ? 2 + (b - r) / delta
          : 4 + (r - g) / delta;
  return [
    Math.round((360 + 60 * sector) % 360),
    high ? Math.round((100 * delta) / high) : 0,
    Math.round((100 * high) / 255),
  ];
}
