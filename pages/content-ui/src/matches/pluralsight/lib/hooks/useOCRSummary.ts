import { GEMINI_API_KEY } from '@extension/env';
import { GoogleGenAI } from '@google/genai';
import html2canvas from 'html2canvas';
import { useState } from 'react';
import { createWorker } from 'tesseract.js';

type LoadingState = 'idle' | 'capturing' | 'analyzing';
type ViewMode = 'toolbar' | 'captures' | 'analysis';

const ai = new GoogleGenAI({
  apiKey: GEMINI_API_KEY,
});

export const useOCRSummary = () => {
  const [videoCaptures, setVideoCaptures] = useState<HTMLCanvasElement[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [viewMode, setViewMode] = useState<ViewMode>('toolbar');
  const [summary, setSummary] = useState<string>('');
  const [isCopied, setIsCopied] = useState(false);

  const isLoading = loadingState !== 'idle';

  const captureVideoScreenshot = async (): Promise<void> => {
    try {
      setLoadingState('capturing');
      const video = document.querySelector('video');
      if (!video) {
        console.error('No video element found');
        return;
      }

      const canvas = await html2canvas(video);
      setVideoCaptures(prev => [...prev, canvas]);
    } catch (error) {
      console.error('Capture failed:', error);
    } finally {
      setLoadingState('idle');
    }
  };

  const analyzeCaptures = async (): Promise<void> => {
    try {
      setLoadingState('analyzing');

      const worker = await createWorker('eng', 1, {
        workerPath: chrome.runtime.getURL('content/tesseract.js@v5.0.4_dist_worker.min.js'),
        corePath: chrome.runtime.getURL('content/'),
        langPath: chrome.runtime.getURL('content/lang/'),
      });

      const data = await Promise.all(
        videoCaptures.map(async canvas => {
          const dataImg = canvas.toDataURL();
          const ret = await worker.recognize(dataImg);
          return ret.data.text;
        }),
      );

      await worker.terminate();

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `
          You are a professional note formatter and text cleaner.
          Your task:
          Take the following raw OCR text extracted from multiple screenshots and convert it into a single, clean, and well-structured Markdown document for note-taking.

          Guidelines:
          - Remove OCR artifacts (broken words, duplicated lines, random punctuation, page numbers, headers/footers).
          - Restore correct capitalization and punctuation where possible.
          - Detect and structure sections using Markdown:
            - # for main titles
            - ## for subtitles
            - - or * for bullet lists
            - Use code blocks for commands, snippets, or configurations
          - Combine repeated or similar information from different screenshots into a single coherent section.
          - If text looks fragmented, merge it naturally into paragraphs.
          - Keep the notes concise but complete.
          - Do not add content that wasn't in the text, but you may rephrase for clarity.
          - At the end, include a short summary (3–5 sentences) of the main ideas.

          Input OCR text:
          ${data.join('\n\n')}
          Output:
          A single Markdown document with clear structure, readable notes, and a short summary at the end.
        `,
      });

      if (response.text) {
        setSummary(response.text);
        setViewMode('analysis');
      }
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setLoadingState('idle');
    }
  };

  const copySummary = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(summary);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const removeCapture = (index: number): void => {
    setVideoCaptures(prev => prev.filter((_, i) => i !== index));
  };

  const showCaptures = (): void => {
    setViewMode('captures');
  };

  const showToolbar = (): void => {
    setViewMode('toolbar');
  };

  const reanalyze = async (): Promise<void> => {
    await analyzeCaptures();
  };

  return {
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
  };
};
