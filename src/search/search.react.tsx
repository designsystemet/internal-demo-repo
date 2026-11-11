import cl from 'clsx/lite';
import type { ComponentProps } from 'react';
import { styles } from '../index';
import type { DefaultProps } from '../types';

export type SearchProps = ComponentProps<'form'> & DefaultProps;

/**
 * A search field. Put a `SearchInput` in it, and a `SearchClear` and a
 * `Button` with `type='submit'` if you want them.
 *
 * ```tsx
 * <Search action='/search'>
 *   <SearchInput aria-label='Search' name='q' />
 *   <SearchClear />
 *   <Button type='submit'>Search</Button>
 * </Search>
 * ```
 */
export function Search({ className, ...rest }: SearchProps) {
  return <form className={cl(styles.search, className)} {...rest} />;
}

export type SearchInputProps = Omit<ComponentProps<'input'>, 'type'> &
  DefaultProps;

/**
 * The field to type in. Give it a name with a `<label>`, or with `aria-label`
 * where it is obvious what the field is for.
 *
 * `SearchClear` is shown when the placeholder is not, so the field has an
 * empty placeholder unless you set one.
 */
export function SearchInput({ className, ...rest }: SearchInputProps) {
  return (
    <input
      className={cl(styles.searchInput, className)}
      enterKeyHint='search'
      placeholder=' '
      type='search'
      {...rest}
    />
  );
}

export type SearchClearProps = ComponentProps<'button'> & DefaultProps;

/**
 * Empties the field. It is only shown when there is something in it.
 *
 * The button resets the form, which does nothing to a `SearchInput` with
 * `value` and `onChange`. Then empty your state in `onClick`.
 *
 * It only has an icon, so it is named with `aria-label`. The default is
 * 'Clear'.
 */
export function SearchClear({ className, ...rest }: SearchClearProps) {
  return (
    <button
      aria-label='Clear'
      className={cl(styles.searchClear, className)}
      type='reset'
      {...rest}
    />
  );
}
