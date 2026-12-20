// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders gravelblock title', () => {
    render(<App />);
    const titleElement = screen.getByText(/gravelblock/i);
    expect(titleElement).toBeInTheDocument();
});
