import type { Meta, StoryObj } from '@storybook/react-vite';
import { styles } from '../index';

/**
 * Storybook renders the stories with React, but the markup is plain HTML
 * with class names from `styles`. It works the same in any framework.
 */
const meta = {
  title: 'Alert/Web',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className={styles.alert}>You can apply until 1 December.</div>
  ),
};

/** `data-color` says what kind of message it is, and changes the icon. */
export const Colors: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div className={styles.alert} data-color='info'>
        You can apply until 1 December.
      </div>
      <div className={styles.alert} data-color='success'>
        Your application is sent.
      </div>
      <div className={styles.alert} data-color='warning'>
        The service is down for maintenance tonight.
      </div>
      <div className={styles.alert} data-color='danger'>
        We could not send your application.
      </div>
    </div>
  ),
};
