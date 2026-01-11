/**                                                                       @about
@file: _utils_.ts
***                                                                           */
// eslint-disable-next-line @stylistic/object-curly-newline
import {getEmbedMeta} from './_macro_' with { type: 'macro'};
export const META = getEmbedMeta();


type ColorCodesKeys = 'bold' | 'red' | 'cyan' | 'blue' | 'gray' | 'yellow';
type ColorFunction<T extends ColorCodesKeys[] = []> = ((text: string)=> string) & {
  [K in ColorCodesKeys]: ColorFunction<[...T, K]>;
};

// eslint-disable-next-line @stylistic/max-len
export const pretty = <T extends ColorCodesKeys[]>(codes: [number, number][] = []): ColorFunction<T> => {
  const colur = ((text: string): string =>
    (!(typeof process !== 'undefined' && !!process.stdout?.isTTY)
      ? text
      : codes.map(([s]) =>
        `\x1b[${s}m`).join('') + text + codes.map(([, e]) =>
        `\x1b[${e}m`).reverse().join(''))
  ) as ColorFunction<T>;
  Object.entries({
    bold: null, red: 31, cyan: 36, blue: 34, gray: 90, yellow: 33,
  } as Record<ColorCodesKeys, number | null>)
    .forEach(([n, c]) =>
      Object.defineProperty(colur, n, {
        get: () => pretty([...codes, [c ?? 1, c ? 39 : 22] ]),
      }));
  return colur;
};
