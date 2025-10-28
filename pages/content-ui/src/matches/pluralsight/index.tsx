import inlineCss from '../../../dist/pluralsight/index.css?inline';
import { initAppWithShadow } from '@extension/shared';
import App from '@src/matches/pluralsight/App';

initAppWithShadow({ id: 'CEB-extension-pluralsight', app: <App />, inlineCss });
