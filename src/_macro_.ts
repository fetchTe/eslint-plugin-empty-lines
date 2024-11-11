import PKG from '../package.json';

const BUILD = {
  repo: PKG.repository.url,
  name: PKG.name,
  version: PKG.version,
  description: PKG.description,
  btime: new Date().toISOString().slice(0, 16).replace(':', ''),
} as const;

export const getEmbedMeta = () => {
  return BUILD;
};
