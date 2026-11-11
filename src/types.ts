/// <reference path="../designsystemet/types.d.ts" preserve="true" />
import type { Color, SeverityColors, Size } from '@digdir/designsystemet-types';

/** Props all React components accept. The colors come from your theme. */
export type DefaultProps = {
  /** Change the color of the component and everything inside it */
  'data-color'?: Color | SeverityColors;
  /** Change the size of the component and everything inside it */
  'data-size'?: Size;
};
