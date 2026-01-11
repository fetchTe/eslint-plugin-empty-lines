/**                                                                       @about
@file: _macro_.ts
@desc: exported as static obj via bun build
***                                                                           */
import PKG from '../package.json';

const BUILD = {
  btime: new Date().toISOString().slice(0, 16).replace(':', ''),
  bugs: PKG.bugs.url,
  description: PKG.description,
  docs: 'docs',
  home: PKG.homepage,
  name: PKG.name,
  name_short: PKG.name.replace('eslint-plugin-', ''),
  repo: PKG.repository.url,
  version: PKG.version,
} as const;

export const getEmbedMeta = () => {
  return BUILD;
};
