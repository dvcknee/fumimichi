import { buildPitchContour, splitHiraganaMorae } from '../../domain/pitch';

interface PitchDiagramProps {
  reading: string;
  downstep?: number;
  variant?: 'inline' | 'tier';
}

export function PitchDiagram({ reading, downstep, variant = 'inline' }: PitchDiagramProps) {
  if (downstep === undefined) {
    const morae = splitHiraganaMorae(reading);
    if (morae.length === 0) {
      if (variant === 'tier') {
        return (
          <div className="pitch-tier-row">
            <span className="pitch-tier-label">Âm đọc:</span>
            <span className="jp-sans">{reading}</span>
          </div>
        );
      }
      return <span className="jp-sans text-muted">({reading})</span>;
    }
    const neutralContent = (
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
    if (variant === 'tier') {
      return (
        <div className="pitch-tier-row">
          <span className="pitch-tier-label">Âm đọc &amp; Nhịp phách:</span>
          {neutralContent}
        </div>
      );
    }
    return neutralContent;
  }

  const contour = buildPitchContour(reading, downstep);

  const contourContent = (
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

  if (variant === 'tier') {
    return (
      <div className="pitch-tier-row">
        <span className="pitch-tier-label">Âm đọc &amp; Trọng âm:</span>
        {contourContent}
      </div>
    );
  }

  return contourContent;
}
