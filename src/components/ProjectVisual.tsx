const PREVIEWS: Record<string, string> = {
  yarnistry: '/projects/yarnistry.jpg',
  zylunera: '/projects/zylunera.jpg',
  'zia-homeopathic': '/projects/zia-clinic.jpg',
  avernus: '/projects/avernus.jpg',
  'quiz-portal': '/projects/quiz-app.jpg',
  'tic-tac-toe': '/projects/tic-tac-toe.jpg',
  'word-circle': '/projects/word-circle.jpg',
  'test-tube': '/projects/test-tube.jpg',
  flappy: '/projects/flappy.jpg',
};

type Props = {
  id: string;
  title: string;
};

export function ProjectVisual({ id, title }: Props) {
  const src = PREVIEWS[id];

  return (
    <div className="preview">
      {src ? (
        <img src={src} alt="" width={1600} height={900} loading="lazy" decoding="async" />
      ) : (
        <span className="preview-fallback">{title}</span>
      )}
    </div>
  );
}
