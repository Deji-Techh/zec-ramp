import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { Button } from '../Button.tsx';

afterEach(cleanup);

describe('Button', () => {
  it('renders children and handles clicks', async () => {
    let clicked = 0;
    render(<Button onClick={() => { clicked += 1; }}>Save</Button>);
    const el = screen.getByRole('button', { name: 'Save' });
    expect(el).toBeDefined();
    el.click();
    expect(clicked).toBe(1);
  });

  it('disables interaction when disabled', () => {
    render(<Button disabled>Save</Button>);
    expect(screen.getByRole('button').hasAttribute('disabled')).toBe(true);
  });
});
