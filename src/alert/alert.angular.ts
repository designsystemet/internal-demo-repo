import { styles } from '@acme/design';
import { Directive } from '@angular/core';

/**
 * Tells the user something they need to know. Set `data-color` to `info`,
 * `success`, `warning` or `danger` to say what kind of message it is.
 *
 * ```html
 * <div acmeAlert data-color="warning">The service is down tonight.</div>
 * ```
 */
@Directive({
  selector: '[acmeAlert]',
  host: {
    '[class]': 'className',
  },
})
export class Alert {
  protected readonly className = styles.alert;
}
