# Contributing

This is a starting point for how your team works on the design system. Change it to fit how you work.

## Before you make a component

Ask these questions in order, and stop at the first yes:

1. **Does Designsystemet have it?** Use it as is, like [`alert`](src/alert/alert.module.css).
2. **Is it a Designsystemet component with a different look or an extra variant?** Extend it, like [`button`](src/button/button.module.css).
3. **Is it something Designsystemet does not have?** Create it, like [`search`](src/search/search.module.css). Build it from Designsystemet's components where you can. If other organisations could use it too, [suggest it to Designsystemet](https://github.com/digdir/designsystemet/issues) first.

A component belongs in the design system when it is used, or will be used, by more than one application. Something only one application needs is better kept in that application.

## Workflow

1. Create a branch from `main`.
2. Make the change. Run `pnpm dev` to work in Storybook.
3. Run `pnpm lint:fix` and `pnpm types`.
4. Open a pull request. Describe what has changed for those who use the design system.
5. A developer and a designer review the pull request. The checks in GitHub Actions must pass.

## Code conventions

### Styling

- Make the CSS first. The component must work with plain HTML, without a framework.
- One folder per component, with the CSS in `<name>.module.css`, wrapped in `@layer acme.components`.
- Start every class name with the name of the component (`.search`, `.searchInput`). All files end up in the same CSS Module.
- Add every class that applications need to `styles` in `src/index.ts`.
- Use data attributes for variants and states (`data-shape='pill'`), and ARIA attributes where they exist (`aria-pressed`, `aria-current`).
- Use tokens (`--ds-color-*`, `--ds-size-*`) and not fixed values, so the component follows the theme, the color scheme and the size mode.
- To change a Designsystemet component, set its component tokens (`--dsc-*`) before you overwrite its properties.
- Respect `prefers-reduced-motion` when you animate.

### Wrappers

- A wrapper puts class names from `styles` on HTML, and nothing more. Looks and behaviour belong in the CSS, so they are the same for everyone.
- Name the files after the framework: `<name>.react.tsx`, `<name>.angular.ts`.
- Turn variants into props that set the data attribute (`shape` sets `data-shape`).
- Give the wrappers of a component the same names, props and defaults in every framework.
- Prefer several small components over one with many props.

React:

- Accept all props of the element you render, and pass them on to it.
- Merge `className` with `clsx`, so those who use the component can add their own.
- Write JSDoc with `@default` on your own props. Storybook shows it in the props table.

Angular:

- Make a directive for the HTML element (`button[acmeButton]`), not a component with a template.
- Set the class name with `'[class]'` in `host`. It is added to the classes the element already has.
- Set defaults as attributes in `host` (`type: 'button'`). An attribute in the template wins over them.

### Stories

- One story per variant and state in `<name>.web.stories.tsx`, with plain HTML.
- One story file per React component, `<name>.react.stories.tsx`, to show and try the props.
- Look at the Accessibility panel in Storybook for every story.

## Accessibility

Components from Designsystemet are tested for accessibility. Components you create are your responsibility:

- Use the right HTML element before you reach for ARIA.
- Check that everything works with a keyboard, and that focus is visible.
- Test in light and dark color scheme, in all size modes, and zoomed to 400 %.
- Automatic checks find some of the problems, not all. Test with a screen reader as well.

## Versions

Follow [semantic versioning](https://semver.org). These are breaking changes for those who use the design system, and need a new major version:

- Removing or renaming a class in `styles`, a component, a directive, a prop or a value of a prop
- Removing or renaming a token or a color in the theme
- Changing the markup a component needs, or the markup a wrapper renders, in a way that can break an application
- Updating Designsystemet to a new major version
