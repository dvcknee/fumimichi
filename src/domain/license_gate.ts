import type { LevelId, StudyCard } from './types';

export const COMMERCIAL_SAFE_LICENSES = new Set([
  'CC-BY-SA-4.0',
  'CC-BY-SA-3.0',
  'CC-BY-4.0',
  'CC-BY-2.0-FR',
  'CC0-1.0',
  'Public-Domain',
  'Original-Fumimichi',
]);

export interface OpenLexiconBatchItem {
  level: LevelId;
  sourceName: string;
  license: string;
  attributionUrl?: string;
  card: StudyCard;
}

export interface OpenLexiconBatch {
  batchId: string;
  generatedAt: string;
  items: OpenLexiconBatchItem[];
}

export function validateOpenLexiconBatch(batch: unknown): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!batch || typeof batch !== 'object' || Array.isArray(batch)) {
    return { valid: false, errors: ['Batch root must be a JSON object.'] };
  }

  const root = batch as Record<string, unknown>;
  if (typeof root.batchId !== 'string' || !root.batchId.trim()) {
    errors.push('Missing non-empty batchId.');
  }
  if (!Array.isArray(root.items) || root.items.length === 0) {
    errors.push('Batch items array must contain at least 1 item.');
    return { valid: false, errors };
  }

  const seenIds = new Set<string>();
  for (let i = 0; i < root.items.length; i++) {
    const raw = root.items[i] as Record<string, unknown>;
    const label = `Item[${i}]`;
    if (!raw || typeof raw !== 'object') {
      errors.push(`${label}: must be an object.`);
      continue;
    }

    const license = typeof raw.license === 'string' ? raw.license.trim() : '';
    const sourceName = typeof raw.sourceName === 'string' ? raw.sourceName.trim() : '';

    if (!sourceName) {
      errors.push(`${label}: missing sourceName attribution.`);
    }
    if (!COMMERCIAL_SAFE_LICENSES.has(license)) {
      errors.push(
        `${label}: license '${license || 'NONE'}' is blocked by commercial-safe gate (NC/ND/unverified sources are prohibited).`
      );
    }

    const card = raw.card as StudyCard | undefined;
    if (!card || typeof card !== 'object') {
      errors.push(`${label}: missing card payload.`);
      continue;
    }
    if (!card.id || seenIds.has(card.id)) {
      errors.push(`${label}: missing or duplicate card.id '${String(card.id)}'.`);
    }
    seenIds.add(card.id);

    if (!card.headword?.trim() || !card.reading?.trim() || !card.meaningVi?.trim()) {
      errors.push(`${label} (${card.id}): headword, reading, and meaningVi are required.`);
    }
    if (card.pitchAccent !== undefined && (!Number.isInteger(card.pitchAccent) || card.pitchAccent < 0)) {
      errors.push(`${label} (${card.id}): pitchAccent must be a non-negative integer.`);
    }
  }

  return { valid: errors.length === 0, errors };
}
