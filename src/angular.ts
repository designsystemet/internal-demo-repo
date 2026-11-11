/**
 * The design system for Angular.
 *
 * The directives only set the class names from `./index` on the element
 * they are put on. The styling and the behaviour are the same with and
 * without Angular.
 *
 * Angular's compiler builds these files on their own, after Vite has built
 * the rest. That is why they import `styles` from the package by name, and
 * not from `./index`.
 */
export { Alert } from './alert/alert.angular';
export { Button } from './button/button.angular';
export { Search, SearchClear, SearchInput } from './search/search.angular';
