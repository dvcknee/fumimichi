import { buildPitchContour } from '../../domain/pitch';

interface PitchDiagramProps {
  reading: string;
  downstep?: number;
}

export function PitchDiagram({ reading, downstep }: PitchDiagramProps) {
  if (downstep === undefined) {
    return <span className="jp-sans text-muted">({reading})</span>;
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
