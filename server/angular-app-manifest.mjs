
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://aymen1720.github.io/portfolio/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/portfolio"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 785, hash: '02b48eece1ff2555c1ffc3ffd883de09d73c37f4aa80626d6e6082b30470963d', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 984, hash: '8aa323e0dfbeaa848fa0b8b1bdac401cbdc0b5f49a7c4067b40737f5491a5d18', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 13515, hash: 'd91bd320858a81e1cd4babcf10270f8b4cab23a8e4313dc3c36391e377d99174', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-WGDPC42E.css': {size: 1299, hash: 'dLfamxxdJ68', text: () => import('./assets-chunks/styles-WGDPC42E_css.mjs').then(m => m.default)}
  },
};
