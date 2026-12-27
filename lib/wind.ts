/** One wind for the whole opening scene, so clouds, water, coat and leaves all feel the same gust. */

/** Strength of the wind at a moment, 0–1. Time in seconds. */
export const gust = (t: number) =>
  Math.min(1, Math.max(0, 0.4 + 0.3 * Math.sin(t * 0.5) + 0.22 * Math.sin(t * 1.13 + 1.3) + 0.12 * Math.sin(t * 2.7 + 0.4)))

/** How far the wind has carried something by then: the running total of `gust` */
export const carried = (t: number) =>
  0.4 * t - 0.6 * Math.cos(t * 0.5) - 0.195 * Math.cos(t * 1.13 + 1.3) - 0.044 * Math.cos(t * 2.7 + 0.4)
