/**
 * The design system for the web, without a framework.
 *
 * Applications set the class names from `styles` on their own HTML,
 * in whatever they use to make it.
 */

// Behaviour for Designsystemet's components, like popovers, tabs and tooltips.
// https://github.com/digdir/designsystemet/tree/main/packages/web
import '@digdir/designsystemet-web';
import css from './styles.module.css';

/**
 * The class names of the design system.
 *
 * @example
 * <button class={styles.button} data-variant='secondary'>Click me</button>
 */
export const styles = {
  alert: css.alert,
  button: css.button,
  search: css.search,
  searchInput: css.searchInput,
  searchClear: css.searchClear,
};
