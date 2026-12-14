export type RubySegment =
  | { kind: 'text'; text: string }
  | { kind: 'ruby'; base: string; rt: string }
  | { kind: 'strong'; children: Array<{ kind: 'text'; text: string } | { kind: 'ruby'; base: string; rt: string }> };

const RUBY_PATTERN = /<ruby>([^<>]+)<rt>([^<>]+)<\/rt><\/ruby>/g;

function parseInlineRubyAndText(
  fragment: string
): Array<{ kind: 'text'; text: string } | { kind: 'ruby'; base: string; rt: string }> {
  const result: Array<{ kind: 'text'; text: string } | { kind: 'ruby'; base: string; rt: string }> = [];
  let lastIdx = 0;

  for (const match of fragment.matchAll(RUBY_PATTERN)) {
    const idx = match.index ?? 0;
    if (idx > lastIdx) {
      result.push({ kind: 'text', text: stripAnyRawAngles(fragment.slice(lastIdx, idx)) });
    }
    result.push({
      kind: 'ruby',
      base: stripAnyRawAngles(match[1]),
      rt: stripAnyRawAngles(match[2]),
    });
    lastIdx = idx + match[0].length;
  }

  if (lastIdx < fragment.length) {
    const tail = stripAnyRawAngles(fragment.slice(lastIdx));
    if (tail.length > 0) {
      result.push({ kind: 'text', text: tail });
    }
  }

  return result;
}

function stripAnyRawAngles(raw: string): string {
  // Neutralize any unexpected/malformed HTML tags by stripping tag brackets while keeping visible text
  return raw.replace(/<\/?[a-zA-Z][^>]*>/g, '');
}

export function stripRubyToPlain(rubyHtml: string): string {
  return rubyHtml
    .replace(/<rt>[\s\S]*?<\/rt>/g, '')
    .replace(/<[^>]+>/g, '')
    .trim();
}

export function parseSafeRubyMarkup(markup: string): RubySegment[] {
  const segments: RubySegment[] = [];
  const strongPattern = /<strong>([\s\S]*?)<\/strong>/g;
  let lastIdx = 0;

  for (const match of markup.matchAll(strongPattern)) {
    const idx = match.index ?? 0;
    if (idx > lastIdx) {
      segments.push(...parseInlineRubyAndText(markup.slice(lastIdx, idx)));
    }
    segments.push({
      kind: 'strong',
      children: parseInlineRubyAndText(match[1]),
    });
    lastIdx = idx + match[0].length;
  }

  if (lastIdx < markup.length) {
    segments.push(...parseInlineRubyAndText(markup.slice(lastIdx)));
  }

  return segments;
}
