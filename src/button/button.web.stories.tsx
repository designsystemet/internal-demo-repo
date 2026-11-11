import type { Meta, StoryObj } from '@storybook/react-vite';
import { styles } from '../index';

/**
 * Storybook renders the stories with React, but the markup is plain HTML
 * with class names from `styles`. It works the same in any framework.
 */
const meta = {
  title: 'Button/Web',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const row = { display: 'flex', flexWrap: 'wrap', gap: '1rem' } as const;

export const Default: Story = {
  render: () => (
    <button className={styles.button} type='button'>
      Button
    </button>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      <button className={styles.button} data-variant='primary' type='button'>
        Primary
      </button>
      <button className={styles.button} data-variant='secondary' type='button'>
        Secondary
      </button>
      <button className={styles.button} data-variant='tertiary' type='button'>
        Tertiary
      </button>
    </div>
  ),
};

/** `data-shape` is a variant this design system adds. */
export const Shapes: Story = {
  render: () => (
    <div style={row}>
      <button className={styles.button} type='button'>
        Default
      </button>
      <button className={styles.button} data-shape='pill' type='button'>
        Pill
      </button>
    </div>
  ),
};

/** The colors come from the theme in `designsystemet.config.json`. */
export const Colors: Story = {
  render: () => (
    <div style={row}>
      <button className={styles.button} data-color='accent' type='button'>
        accent
      </button>
      <button className={styles.button} data-color='brand1' type='button'>
        brand1
      </button>
      <button className={styles.button} data-color='brand2' type='button'>
        brand2
      </button>
      <button className={styles.button} data-color='neutral' type='button'>
        neutral
      </button>
    </div>
  ),
};
