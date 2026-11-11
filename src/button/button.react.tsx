import cl from 'clsx/lite';
import type { ComponentProps } from 'react';
import { styles } from '../index';
import type { DefaultProps } from '../types';

export type ButtonProps = ComponentProps<'button'> &
  DefaultProps & {
    /**
     * How much the button stands out
     * @default 'primary'
     */
    variant?: 'primary' | 'secondary' | 'tertiary';
    /**
     * The shape of the button
     * @default 'default'
     */
    shape?: 'default' | 'pill';
  };

export function Button({ className, shape, variant, ...rest }: ButtonProps) {
  return (
    <button
      className={cl(styles.button, className)}
      data-shape={shape}
      data-variant={variant}
      type='button'
      {...rest}
    />
  );
}
