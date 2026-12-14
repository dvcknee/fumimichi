import { buildPitchContour, splitHiraganaMorae } from '../../domain/pitch';

interface PitchDiagramProps {
  reading: string;
  downstep?: number;
}

export function PitchDiagram({ reading, downstep }: PitchDiagramProps) {
  if (downstep === undefined) {
    const morae = splitHiraganaMorae(reading);
    if (morae.length === 0) {
      return <span className="jp-sans text-muted">({reading})</span>;
    }
    return (
      <span
        className="pitch-wrap"
        title={`Nhịp phách Mora: ${morae.length} phách (${morae.join('・')})`}
      >
        <span
          className="pitch-track jp-sans"
          aria-label={`Cách đọc ${reading}, ${morae.length} phách Mora`}
        >
          {morae.map((text, idx) => (
            <span key={idx} className="pitch-mora is-neutral">
              {text}
            </span>
          ))}
        </span>
        <span className="pitch-code mono-folio">{morae.length}拍</span>
      </span>
    );
  }

  const contour = buildPitchContour(reading, downstep);

  return (
    <span className="pitch-wrap" title={`Trọng âm Tokyo: ${contour.patternLabel}`}>
      <span className="pitch-track jp-sans" aria-label={`Cách đọc ${reading}, trọng âm ${contour.patternCode}`}>
        {contour.morae.map((mora, idx) => {
          const cls = [
            'pitch-mora',
            mora.high ? 'is-high' : 'is-low',
            mora.dropAfter ? 'has-drop' : '',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <span key={idx} className={cls}>
              {mora.text}
            </span>
          );
        })}
      </span>
      <span className="pitch-code mono-folio">{contour.patternCode}</span>
    </span>
  );
}
