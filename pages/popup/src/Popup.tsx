import '@src/Popup.css';
import { t } from '@extension/i18n';
import { PROJECT_URL_OBJECT, useStorage, withErrorBoundary, withSuspense } from '@extension/shared';
import { exampleThemeStorage } from '@extension/storage';
import { cn, ErrorDisplay, LoadingSpinner, ToggleButton } from '@extension/ui';
import { useEffect } from 'react';

const notificationOptions = {
  type: 'basic',
  iconUrl: chrome.runtime.getURL('icon-34.png'),
  title: 'Injecting content script error',
  message: 'You cannot inject script here!',
} as const;

const Popup = () => {
  const { isLight } = useStorage(exampleThemeStorage);
  const logo = isLight ? 'popup/logo_vertical.svg' : 'popup/logo_vertical_dark.svg';

  const goGithubSite = () => chrome.tabs.create(PROJECT_URL_OBJECT);

  const injectContentScript = async () => {
    const [tab] = await chrome.tabs.query({ currentWindow: true, active: true });

    if (tab.url!.startsWith('about:') || tab.url!.startsWith('chrome:')) {
      chrome.notifications.create('inject-error', notificationOptions);
    }

    await chrome.scripting
      .executeScript({
        target: { tabId: tab.id! },
        files: ['/content/pluralsight.iife.js'],
      })
      .catch(err => {
        // Handling errors related to other paths
        if (err.message.includes('Cannot access a chrome:// URL')) {
          chrome.notifications.create('inject-error', notificationOptions);
        }
      });
  };

  const takeVideoScreenshot = async () => {
    const [tab] = await chrome.tabs.query({ currentWindow: true, active: true });

    try {
      const response = await chrome.tabs.sendMessage(tab.id!, { action: 'captureVideo' });

      if (response.success) {
        // Descargar la imagen
        console.log(response.data);
      } else {
        console.error('Failed to capture video screenshot');
      }
    } catch (error) {
      console.error('Error taking screenshot:', error);
    }
  };

  const analyzeVideoCaptures = async () => {
    const [tab] = await chrome.tabs.query({ currentWindow: true, active: true });

    try {
      const response = await chrome.tabs.sendMessage(tab.id!, { action: 'analyzeCaptures' });

      if (response.success) {
        // Descargar la imagen
        console.log(response.data);
      } else {
        console.error('Failed to analyze video captures');
      }
    } catch (error) {
      console.error('Error analyzing captures:', error);
    }
  };

  useEffect(() => {
    injectContentScript();
  }, []);

  return (
    <div className={cn('App', isLight ? 'bg-slate-50' : 'bg-gray-800')}>
      <header className={cn('App-header', isLight ? 'text-gray-900' : 'text-gray-100')}>
        <button onClick={goGithubSite}>
          <img src={chrome.runtime.getURL(logo)} className="App-logo" alt="logo" />
        </button>
        <p>
          Edit <code>pages/popup/src/Popup.tsx</code>
        </p>
        <button
          className={cn(
            'mt-4 rounded px-4 py-1 font-bold shadow hover:scale-105',
            isLight ? 'bg-blue-200 text-black' : 'bg-gray-700 text-white',
          )}
          onClick={injectContentScript}>
          {t('injectButton')}
        </button>
        <ToggleButton>{t('toggleTheme')}</ToggleButton>
        <button
          className={cn(
            'mt-4 rounded px-4 py-1 font-bold shadow hover:scale-105',
            isLight ? 'bg-green-200 text-black' : 'bg-green-700 text-white',
          )}
          onClick={takeVideoScreenshot}>
          📸 tOMAR screenshot
        </button>
        <button
          onClick={analyzeVideoCaptures}
          className={cn(
            'mt-4 rounded px-4 py-1 font-bold shadow hover:scale-105',
            isLight ? 'bg-yellow-200 text-black' : 'bg-yellow-700 text-white',
          )}>
          Get Summary
        </button>
      </header>
    </div>
  );
};

export default withErrorBoundary(withSuspense(Popup, <LoadingSpinner />), ErrorDisplay);
