/**
 * The design system for React.
 *
 * The components only render HTML with the class names from `./index`.
 * The styling and the behaviour are the same with and without React.
 */
export { Alert, type AlertProps } from './alert/alert.react';
export { Button, type ButtonProps } from './button/button.react';
export {
  Search,
  SearchClear,
  type SearchClearProps,
  SearchInput,
  type SearchInputProps,
  type SearchProps,
} from './search/search.react';
export type { DefaultProps } from './types';
