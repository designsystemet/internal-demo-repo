import { styles } from '@acme/design';
import { Directive } from '@angular/core';

/**
 * A search field. Put an `acmeSearchInput` in it, and an `acmeSearchClear`
 * and an `acmeButton` with `type="submit"` if you want them.
 *
 * ```html
 * <form acmeSearch action="/search">
 *   <input acmeSearchInput aria-label="Search" name="q" />
 *   <button acmeSearchClear></button>
 *   <button acmeButton type="submit">Search</button>
 * </form>
 * ```
 */
@Directive({
  selector: 'form[acmeSearch]',
  host: {
    '[class]': 'className',
  },
})
export class Search {
  protected readonly className = styles.search;
}

/**
 * The field to type in. Give it a name with a `<label>`, or with `aria-label`
 * where it is obvious what the field is for.
 *
 * `acmeSearchClear` is shown when the placeholder is not, so the field has an
 * empty placeholder unless you set one.
 */
@Directive({
  selector: 'input[acmeSearchInput]',
  host: {
    '[class]': 'className',
    enterkeyhint: 'search',
    placeholder: ' ',
    type: 'search',
  },
})
export class SearchInput {
  protected readonly className = styles.searchInput;
}

/**
 * Empties the field. It is only shown when there is something in it.
 *
 * The button resets the form. It only has an icon, so it is named with
 * `aria-label`. The default is 'Clear'.
 */
@Directive({
  selector: 'button[acmeSearchClear]',
  host: {
    '[class]': 'className',
    'aria-label': 'Clear',
    type: 'reset',
  },
})
export class SearchClear {
  protected readonly className = styles.searchClear;
}
