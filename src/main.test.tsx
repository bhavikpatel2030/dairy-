import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { App } from './main';

describe('App component', () => {
  it('renders correctly', () => {
    render(<App />);
    const headingElement = screen.getByText(/Hello from My Google AI Studio App/i);
    expect(headingElement).toBeDefined();
  });
});
