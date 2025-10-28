import { PhotoProvider, PhotoView } from 'react-photo-view';

interface ScreenshotsPreviewProps {
  canvases: HTMLCanvasElement[];
  onRemove?: (index: number) => void;
}

export const ScreenshotsPreview = ({ canvases, onRemove }: ScreenshotsPreviewProps) => {
  if (canvases.length === 0) {
    return null;
  }

  return (
    <PhotoProvider>
      <div className="z-15 mt-3 max-h-64 overflow-y-auto rounded-lg border border-slate-700/50 bg-slate-900/95 p-3 shadow-2xl backdrop-blur-md">
        <div className="grid grid-cols-2 gap-2">
          {canvases.map((canvas, idx) => (
            <div key={idx} className="group relative">
              <PhotoView key={idx} src={canvas.toDataURL()}>
                <img
                  src={canvas.toDataURL()}
                  alt={`Screenshot ${idx}`}
                  className="h-24 w-full rounded-md border border-slate-600/50 object-cover transition-colors hover:border-slate-400"
                />
              </PhotoView>
              {onRemove && (
                <button
                  onClick={() => onRemove(idx)}
                  className="absolute right-1 top-1 rounded bg-red-600 p-1 opacity-0 transition-opacity hover:bg-red-700 group-hover:opacity-100"
                  title="Remove screenshot"
                  type="button">
                  <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
                  </svg>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </PhotoProvider>
  );
};
