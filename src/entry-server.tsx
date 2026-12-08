import { renderToString } from 'react-dom/server';
import { App } from './App';

export { pages } from './page-metadata';
export { site } from './site.config';

export function render(path: string): string {
  return renderToString(<App path={path} />);
}
