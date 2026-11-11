import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../button/button.react';
import { Search, SearchClear, SearchInput } from './search.react';

const meta = {
  title: 'Search/React',
  component: Search,
  args: {
    // Keeps Storybook from leaving the story when the form is submitted
    onSubmit: (event) => event.preventDefault(),
  },
} satisfies Meta<typeof Search>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <SearchInput aria-label='Search' name='q' />
        <SearchClear />
      </>
    ),
  },
};

export const WithButton: Story = {
  args: {
    children: (
      <>
        <SearchInput aria-label='Search' name='q' />
        <SearchClear />
        <Button type='submit'>Search</Button>
      </>
    ),
  },
};

/**
 * With `value` and `onChange` on the field, resetting the form does nothing.
 * Empty your state when the clear button is clicked.
 */
export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState('');

    return (
      <>
        <Search {...args}>
          <SearchInput
            aria-label='Search'
            name='q'
            onChange={(event) => setValue(event.target.value)}
            value={value}
          />
          <SearchClear onClick={() => setValue('')} />
          <Button type='submit'>Search</Button>
        </Search>
        <p>You are searching for: {value}</p>
      </>
    );
  },
};
