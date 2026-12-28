"use client";
import { useState } from "react";
import { hsv } from "@/data/hsv";
export function Lab() {
  const [rgb, set] = useState([64, 128, 192]);
  const [h, s, v] = hsv(rgb);
  return (
    <div className="lab">
      <div style={{ backgroundColor: "rgb(" + rgb.join(",") + ")" }} />
      <div>
        {["Rojo", "Verde", "Azul"].map((label, i) => (
          <label key={label}>
            {label}
            <input
              type="range"
              max="255"
              value={rgb[i]}
              onChange={(e) =>
                set(rgb.map((x, j) => (i === j ? Number(e.target.value) : x)))
              }
            />
            {rgb[i]}
          </label>
        ))}
        <output>
          HSV · {h}° / {s}% / {v}%
        </output>
      </div>
    </div>
  );
}
