import { Fragment } from 'react';
import { parseSafeRubyMarkup } from '../../domain/ruby';

interface RubyTextProps {
  markup: string;
}

export function RubyText({ markup }: RubyTextProps) {
  const segments = parseSafeRubyMarkup(markup);
  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <Fragment key={idx}>{seg.text}</Fragment>;
        }
        if (seg.kind === 'ruby') {
          return (
            <ruby key={idx}>
              {seg.base}
              <rt>{seg.rt}</rt>
            </ruby>
          );
        }
        return (
          <strong key={idx}>
            {seg.children.map((child, cIdx) =>
              child.kind === 'text' ? (
                <Fragment key={cIdx}>{child.text}</Fragment>
              ) : (
                <ruby key={cIdx}>
                  {child.base}
                  <rt>{child.rt}</rt>
                </ruby>
              )
            )}
          </strong>
        );
      })}
    </>
  );
}
