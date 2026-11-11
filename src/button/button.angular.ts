import { styles } from '@acme/design';
import { Directive, input } from '@angular/core';

/**
 * A button. Put it on a `<button>` element.
 *
 * ```html
 * <button acmeButton variant="secondary">Click me</button>
 * ```
 */
@Directive({
  selector: 'button[acmeButton]',
  host: {
    '[class]': 'className',
    '[attr.data-shape]': 'shape()',
    '[attr.data-variant]': 'variant()',
    type: 'button',
  },
})
export class Button {
  /** How much the button stands out. The default is 'primary'. */
  readonly variant = input<'primary' | 'secondary' | 'tertiary'>();
  /** The shape of the button. The default is 'default'. */
  readonly shape = input<'default' | 'pill'>();

  protected readonly className = styles.button;
}
