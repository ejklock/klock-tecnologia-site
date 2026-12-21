/**
 * "Linhas que aceleram": each slogan line enters sooner after the
 * previous one than the one before — 800, 650, 500, 370, 280, 200ms
 * gaps, then 160ms — so the sequence gathers speed and lands.
 */
const LINE_GAPS = [800, 650, 500, 370, 280, 200];

export function lineDelays(count: number): number[] {
  const delays = [0];
  for (let index = 1; index < count; index += 1) {
    delays.push((delays[index - 1] ?? 0) + (LINE_GAPS[index - 1] ?? 160));
  }
  return delays;
}

export function sloganLines(text: string): string[] {
  return text.match(/[^.!?]+[.!?]+["”']?|\S[^.!?]*$/g)?.map((line) => line.trim()) ?? [text];
}

/** When the last line has landed and the green rule can appear. */
export function sloganSettledMs(text: string): number {
  const delays = lineDelays(sloganLines(text).length);
  return (delays[delays.length - 1] ?? 0) + 350;
}

