import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FormEvent } from 'react';
import { styles } from '../index';

const meta = {
  title: 'Search/Web',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Keeps Storybook from leaving the story when the form is submitted */
const stay = (event: FormEvent) => event.preventDefault();

/** Without a search button, the field gets a magnifying glass. */
export const Default: Story = {
  render: () => (
    <form className={styles.search} onSubmit={stay}>
      <input
        aria-label='Search'
        className={styles.searchInput}
        enterKeyHint='search'
        name='q'
        type='search'
      />
    </form>
  ),
};

/**
 * Type in the field to see the clear button. It needs a `placeholder` on the
 * field, since it is shown when the placeholder is not. Use `placeholder=" "`
 * for a field without placeholder text.
 */
export const WithClear: Story = {
  render: () => (
    <form className={styles.search} onSubmit={stay}>
      <input
        aria-label='Search'
        className={styles.searchInput}
        enterKeyHint='search'
        name='q'
        placeholder=' '
        type='search'
      />
      <button
        aria-label='Clear'
        className={styles.searchClear}
        type='reset'
      ></button>
    </form>
  ),
};

export const WithButton: Story = {
  render: () => (
    <form className={styles.search} onSubmit={stay}>
      <input
        aria-label='Search'
        className={styles.searchInput}
        enterKeyHint='search'
        name='q'
        placeholder=' '
        type='search'
      />
      <button
        aria-label='Clear'
        className={styles.searchClear}
        type='reset'
      ></button>
      <button className={styles.button} type='submit'>
        Search
      </button>
    </form>
  ),
};

export const WithSecondaryButton: Story = {
  render: () => (
    <form className={styles.search} onSubmit={stay}>
      <input
        aria-label='Search'
        className={styles.searchInput}
        enterKeyHint='search'
        name='q'
        placeholder=' '
        type='search'
      />
      <button
        aria-label='Clear'
        className={styles.searchClear}
        type='reset'
      ></button>
      <button className={styles.button} data-variant='secondary' type='submit'>
        Search
      </button>
    </form>
  ),
};
