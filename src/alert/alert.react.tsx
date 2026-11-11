import cl from 'clsx/lite';
import type { ComponentProps } from 'react';
import { styles } from '../index';
import type { DefaultProps } from '../types';

export type AlertProps = ComponentProps<'div'> & DefaultProps;

/**
 * Tells the user something they need to know. Set `data-color` to `info`,
 * `success`, `warning` or `danger` to say what kind of message it is.
 */
export function Alert({ className, ...rest }: AlertProps) {
  return <div className={cl(styles.alert, className)} {...rest} />;
}
