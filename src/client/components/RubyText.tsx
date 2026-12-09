import { Fragment } from 'react';
import { parseSafeRubyMarkup } from '../../domain/ruby';
import type { ReadingPassage } from '../../domain/types';

export type GlossaryTerm = ReadingPassage['keyTerms'][number];

interface RubyTextProps {
  markup: string;
  knownBases?: ReadonlySet<string>;
  glossary?: GlossaryTerm[];
  activeTerm?: string | null;
  onSelectTerm?: (term: GlossaryTerm) => void;
}

function findMatchingGloss(base: string, glossary?: GlossaryTerm[]): GlossaryTerm | undefined {
  if (!glossary || glossary.length === 0) return undefined;
  return glossary.find((kt) => kt.term === base || (base.length >= 1 && kt.term.startsWith(base)));
}

export function RubyText({
  markup,
  knownBases,
  glossary,
  activeTerm,
  onSelectTerm,
}: RubyTextProps) {
  const segments = parseSafeRubyMarkup(markup);

  function renderRubyNode(base: string, rt: string, key: string | number) {
    const isKnown = Boolean(knownBases && knownBases.has(base));
    const matchedGloss = onSelectTerm ? findMatchingGloss(base, glossary) : undefined;
    const rubyEl = (
      <ruby key={matchedGloss ? undefined : key} className={isKnown ? 'ruby-known' : undefined}>
        {base}
        <rt>{rt}</rt>
      </ruby>
    );

    if (matchedGloss && onSelectTerm) {
      const isSelected = activeTerm === matchedGloss.term;
      return (
        <button
          key={key}
          type="button"
          className={`inline-gloss-btn ${isSelected ? 'active' : ''}`}
          onClick={() => onSelectTerm(matchedGloss)}
          title={`Xem chú giải: ${matchedGloss.term}`}
        >
          {rubyEl}
        </button>
      );
    }

    return rubyEl;
  }

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <Fragment key={idx}>{seg.text}</Fragment>;
        }
        if (seg.kind === 'ruby') {
          return renderRubyNode(seg.base, seg.rt, idx);
        }
        return (
          <strong key={idx}>
            {seg.children.map((child, cIdx) =>
              child.kind === 'text' ? (
                <Fragment key={cIdx}>{child.text}</Fragment>
              ) : (
                renderRubyNode(child.base, child.rt, `${idx}-${cIdx}`)
              )
            )}
          </strong>
        );
      })}
    </>
  );
}
