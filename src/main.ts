import { createApp, createSSRApp } from 'vue';
import { createPinia } from 'pinia';
import { createWebHistory } from 'vue-router';
import App from './App.vue';
import { createAppRouter } from './app/router';
import { getBrowserLocale, loadStoredLocaleOrNull, resolveInitialLocale } from './app/i18n';
import { getProfileEntryRoute, loadStoredProfileName } from './app/useProfileNameStorage';
import { installAnalyticsRouterTracking } from './features/analytics/analytics';
import { useSecretFileStore } from './features/secret-file/application/useSecretFileStore';
import './styles.css';
import './styles/foundation.css';
import './styles/route-shell.css';
import './styles/story-stage.css';
import './styles/story-dialogue.css';
import './styles/time-machine.css';
import './styles/time-machine-dashboard.css';
import './styles/home-page.css';
import './styles/secondary-pages.css';
import './styles/legal-pages.css';
import './styles/file-manager.css';
import './styles/questionnaire.css';
import './styles/secret-file-preview.css';
import './styles/sponsor-dialog.css';
import './styles/content-warning.css';
import './styles/analytics-consent.css';
import './styles/responsive.css';

const initialProfileName = loadStoredProfileName();
const storedLocaleAtBootstrap = loadStoredLocaleOrNull();
const browserLocaleAtBootstrap = getBrowserLocale();
const initialLocale = resolveInitialLocale(
  null,
  storedLocaleAtBootstrap,
  false,
  browserLocaleAtBootstrap,
);
const basePath = import.meta.env.BASE_URL;
const history = createWebHistory(basePath);
const router = createAppRouter(basePath, getProfileEntryRoute(initialProfileName), initialLocale, history);

void router.replace(history.location).then(() => {
  const appRoot = document.querySelector('#app');
  if (!appRoot) return;

  // A redirect can select a different view than the one in the prerendered HTML.
  const shouldHydrate = appRoot.hasAttribute('data-prerendered') && !router.currentRoute.value.redirectedFrom;
  const app = shouldHydrate
    ? createSSRApp(App, { initialProfileName })
    : createApp(App, { initialProfileName });
  const pinia = createPinia();
  app.use(pinia);
  app.use(router);
  useSecretFileStore(pinia).refresh();
  installAnalyticsRouterTracking(router);
  app.mount(appRoot);
});

window.addEventListener('vite:preloadError', () => {
  window.location.reload();
});
