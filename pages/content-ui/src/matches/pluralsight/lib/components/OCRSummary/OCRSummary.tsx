import { useOCRSummary } from '../../hooks';
import { ScreenshotsPreview, ToolbarSection, ShowSummary } from '@extension/ui';
import type { ToolbarAction } from '@extension/ui';

const CameraIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
    <path d="M12 9a3.75 3.75 0 1 0 0 7.5A3.75 3.75 0 0 0 12 9Z" />
    <path
      fillRule="evenodd"
      d="M9.344 3.071a49.52 49.52 0 0 1 5.312 0c.967.052 1.83.585 2.332 1.39l.821 1.317c.24.383.645.643 1.11.71.386.054.77.113 1.152.177 1.432.239 2.429 1.493 2.429 2.909V18a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3V9.574c0-1.416.997-2.67 2.429-2.909.382-.064.766-.123 1.151-.178a1.56 1.56 0 0 0 1.11-.71l.822-1.315a2.942 2.942 0 0 1 2.332-1.39ZM6.75 12.75a5.25 5.25 0 1 1 10.5 0 5.25 5.25 0 0 1-10.5 0Zm12-1.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
      clipRule="evenodd"
    />
  </svg>
);

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    <path
      fillRule="evenodd"
      d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z"
      clipRule="evenodd"
    />
  </svg>
);

const AnalyzeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
    <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
  </svg>
);

const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
    <path
      fillRule="evenodd"
      d="M7.72 12.53a.75.75 0 010-1.06l7.23-7.23a.75.75 0 111.06 1.06L9.31 11.25h11.38a.75.75 0 010 1.5H9.31l6.7 6.7a.75.75 0 11-1.06 1.06l-7.23-7.23z"
      clipRule="evenodd"
    />
  </svg>
);

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
    <path d="M7.5 3.75a2 2 0 0 0-2 2v13.5a2 2 0 0 0 2 2h10.5a2 2 0 0 0 2-2V5.75a2 2 0 0 0-2-2H7.5Z" />
    <path d="M1 11.75a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 .75.75v10.5c0 .414.336.75.75.75h10.5a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-.75.75H2.75a.75.75 0 0 1-.75-.75V11.75Z" />
  </svg>
);

export const OCRSummary = () => {
  const {
    captureVideoScreenshot,
    analyzeCaptures,
    removeCapture,
    showCaptures,
    showToolbar,
    reanalyze,
    isLoading,
    loadingState,
    viewMode,
    videoCaptures,
    summary,
    copySummary,
    isCopied,
  } = useOCRSummary();

  const toolbarActions: ToolbarAction[] = [
    {
      id: 'capture',
      label: 'Capture',
      icon: <CameraIcon />,
      onClick: captureVideoScreenshot,
      disabled: isLoading,
      isLoading: loadingState === 'capturing',
      loadingText: 'Capturing...',
      variant: 'primary',
    },
    {
      id: 'show-screenshots',
      label: `Show (${videoCaptures.length})`,
      icon: <EyeIcon />,
      onClick: showCaptures,
      disabled: videoCaptures.length === 0 || isLoading,
      isLoading: false,
      variant: 'secondary',
    },
    {
      id: 'analyze',
      label: 'Analyze',
      icon: <AnalyzeIcon />,
      onClick: analyzeCaptures,
      disabled: videoCaptures.length === 0 || isLoading,
      isLoading: loadingState === 'analyzing',
      loadingText: 'Analyzing...',
      variant: 'success',
    },
  ];

  const capturesViewActions: ToolbarAction[] = [
    {
      id: 'back',
      label: 'Back',
      icon: <BackIcon />,
      onClick: showToolbar,
      disabled: isLoading,
      isLoading: false,
      variant: 'secondary',
    },
    {
      id: 'analyze-from-captures',
      label: 'Analyze',
      icon: <AnalyzeIcon />,
      onClick: analyzeCaptures,
      disabled: videoCaptures.length === 0 || isLoading,
      isLoading: loadingState === 'analyzing',
      loadingText: 'Analyzing...',
      variant: 'success',
    },
  ];

  const analysisViewActions: ToolbarAction[] = [
    {
      id: 'back-to-toolbar',
      label: 'Back',
      icon: <BackIcon />,
      onClick: showToolbar,
      disabled: isLoading,
      isLoading: false,
      variant: 'secondary',
    },
    {
      id: 'copy',
      label: isCopied ? 'Copied!' : 'Copy',
      icon: <CopyIcon />,
      onClick: copySummary,
      disabled: isLoading,
      isLoading: false,
      variant: 'secondary',
    },
    {
      id: 'reanalyze',
      label: 'Reanalyze',
      icon: <AnalyzeIcon />,
      onClick: reanalyze,
      disabled: videoCaptures.length === 0 || isLoading,
      isLoading: loadingState === 'analyzing',
      loadingText: 'Analyzing...',
      variant: 'success',
    },
  ];

  return (
    <div className="absolute left-4 top-4 z-[99] h-[calc(100%-16px)] w-1/4">
      {viewMode === 'toolbar' && <ToolbarSection actions={toolbarActions} />}

      {viewMode === 'captures' && (
        <>
          <ToolbarSection actions={capturesViewActions} />
          <ScreenshotsPreview canvases={videoCaptures} onRemove={removeCapture} />
        </>
      )}

      {viewMode === 'analysis' && (
        <>
          <ToolbarSection actions={analysisViewActions} />
          {summary && <ShowSummary summary={summary} isCopied={isCopied} />}
        </>
      )}
    </div>
  );
};
