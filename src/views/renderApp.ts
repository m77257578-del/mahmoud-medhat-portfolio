import { headerHtml, heroHtml, introHtml, tickerHtml } from './layout';
import { contactHtml, footerHtml, servicesHtml, skillsHtml, workHtml } from './sections';
import { modalsHtml, widgetsHtml } from './overlays';

// بتجمع كل أقسام الموقع وترسمها جوه عنصر الـ #app أول ما الصفحة تحمل
export function renderApp(): void {
  const root = document.getElementById('app');
  if (!root) return;
  root.innerHTML = [
    introHtml(),
    headerHtml(),
    heroHtml(),
    tickerHtml(),
    servicesHtml(),
    skillsHtml(),
    workHtml(),
    contactHtml(),
    footerHtml(),
    widgetsHtml(),
    modalsHtml(),
  ].join('\n');
}
