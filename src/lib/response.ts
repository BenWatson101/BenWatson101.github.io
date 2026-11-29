// Unit-step response of a normalized second-order system with natural frequency 1.
export function stepResponse(time: number, damping: number) {
  if (damping === 1) return 1 - Math.exp(-time) * (1 + time);
  if (damping < 1) {
    const frequency = Math.sqrt(1 - damping ** 2);
    return 1 - Math.exp(-damping * time) *
      (Math.cos(frequency * time) + damping / frequency * Math.sin(frequency * time));
  }
  const difference = Math.sqrt(damping ** 2 - 1);
  const slow = -damping + difference;
  const fast = -damping - difference;
  return 1 + (fast * Math.exp(slow * time) - slow * Math.exp(fast * time)) / (slow - fast);
}

export function responseCurve(damping: number) {
  return Array.from({ length: 121 }, (_, index) => {
    const x = 47 + index * 3.45;
    const y = 181 - stepResponse(index * .1, damping) * 87;
    return x.toFixed(2) + ',' + y.toFixed(2);
  }).join(' ');
}
