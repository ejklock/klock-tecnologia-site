/**
 * "Linhas que aceleram": each slogan line enters sooner after the
 * previous one than the one before: 1050, 850, 660, 490, 380, 280ms
 * gaps, then 220ms, so the sequence gathers speed and lands.
 */
const LINE_GAPS = [1050, 850, 660, 490, 380, 280];

export function lineDelays(count: number): number[] {
  const delays = [0];
  for (let index = 1; index < count; index += 1) {
    delays.push((delays[index - 1] ?? 0) + (LINE_GAPS[index - 1] ?? 220));
  }
  return delays;
}

export function sloganLines(text: string): string[] {
  return text.match(/[^.!?]+[.!?]+["”']?|\S[^.!?]*$/g)?.map((line) => line.trim()) ?? [text];
}

/** When the last line has landed and the green rule can appear. */
export function sloganSettledMs(text: string): number {
  const delays = lineDelays(sloganLines(text).length);
  return (delays[delays.length - 1] ?? 0) + 450;
}

