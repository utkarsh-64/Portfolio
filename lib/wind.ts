/** One wind for the whole opening scene, so clouds, water, coat and leaves all feel the same gust. */

/** How quickly gusts follow each other and travel. 1 is a stormy night, this is a breeze. */
const PACE = 0.45

/** Strength of the wind at a moment, 0–1. Time in seconds. */
export const gust = (time: number) => {
  const t = time * PACE
  return Math.min(1, Math.max(0, 0.4 + 0.3 * Math.sin(t * 0.5) + 0.22 * Math.sin(t * 1.13 + 1.3) + 0.12 * Math.sin(t * 2.7 + 0.4)))
}

/** How far the wind has carried something by then: the running total of `gust` */
export const carried = (time: number) => {
  const t = time * PACE
  return 0.4 * t - 0.6 * Math.cos(t * 0.5) - 0.195 * Math.cos(t * 1.13 + 1.3) - 0.044 * Math.cos(t * 2.7 + 0.4)
}
