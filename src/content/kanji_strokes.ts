// Sharded KanjiVG stroke-order loader (Copyright Ulrich Apel, CC BY-SA 3.0)
// https://kanjivg.tagaini.net/ - ViewBox: 0 0 109 109
import { KANJI_STROKE_SHARD_MAP, type KanjiStrokeShardId } from './strokes/index_map';

export interface KanjiStrokeSpec {
  d: string;
  nx: number;
  ny: number;
}

type StrokeDict = Readonly<Record<string, ReadonlyArray<KanjiStrokeSpec>>>;

const shardCache = new Map<KanjiStrokeShardId, Promise<StrokeDict>>();
let allStrokesPromise: Promise<StrokeDict> | null = null;

function loadStrokeShard(shardId: KanjiStrokeShardId): Promise<StrokeDict> {
  const cached = shardCache.get(shardId);
  if (cached) return cached;

  let pending: Promise<StrokeDict>;
  switch (shardId) {
    case 'b':
      pending = import('./strokes/base').then((m) => m.BASE_KANJI_STROKES);
      break;
    case '5':
      pending = import('./strokes/n5_extra').then((m) => m.N5_EXTRA_KANJI_STROKES);
      break;
    case '4':
      pending = import('./strokes/n4_extra').then((m) => m.N4_EXTRA_KANJI_STROKES);
      break;
    case '3':
      pending = import('./strokes/n3_extra').then((m) => m.N3_EXTRA_KANJI_STROKES);
      break;
    case '2':
      pending = import('./strokes/n2_extra').then((m) => m.N2_EXTRA_KANJI_STROKES);
      break;
    case '1a':
      pending = import('./strokes/n1_extra_a').then((m) => m.N1_EXTRA_A_KANJI_STROKES);
      break;
    case '1b':
      pending = import('./strokes/n1_extra_b').then((m) => m.N1_EXTRA_B_KANJI_STROKES);
      break;
    case '1c':
      pending = import('./strokes/n1_extra_c').then((m) => m.N1_EXTRA_C_KANJI_STROKES);
      break;
  }

  shardCache.set(shardId, pending);
  return pending;
}

export async function loadKanjiStrokeByChar(
  kanji: string
): Promise<ReadonlyArray<KanjiStrokeSpec>> {
  const shardId = KANJI_STROKE_SHARD_MAP[kanji];
  if (!shardId) {
    return [];
  }
  const shard = await loadStrokeShard(shardId);
  return shard[kanji] ?? [];
}

export function loadAllKanjiStrokes(): Promise<StrokeDict> {
  if (!allStrokesPromise) {
    allStrokesPromise = Promise.all([
      loadStrokeShard('b'),
      loadStrokeShard('5'),
      loadStrokeShard('4'),
      loadStrokeShard('3'),
      loadStrokeShard('2'),
      loadStrokeShard('1a'),
      loadStrokeShard('1b'),
      loadStrokeShard('1c'),
    ]).then(([base, n5, n4, n3, n2, n1a, n1b, n1c]) => ({
      ...base,
      ...n5,
      ...n4,
      ...n3,
      ...n2,
      ...n1a,
      ...n1b,
      ...n1c,
    }));
  }
  return allStrokesPromise;
}
