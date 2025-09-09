import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Calculator } from './Calculator';

describe('Calculator Component', () => {
  it('renders calculator with all elements', () => {
    render(<Calculator />);
    
    expect(screen.getByText('Calculator')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter first number')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter second number')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /calculate/i })).toBeInTheDocument();
  });

  it('calculates addition correctly', () => {
    render(<Calculator />);
    
    const firstInput = screen.getByPlaceholderText('Enter first number');
    const secondInput = screen.getByPlaceholderText('Enter second number');
    const calculateButton = screen.getByRole('button', { name: /calculate/i });
    
    fireEvent.change(firstInput, { target: { value: '5' } });
    fireEvent.change(secondInput, { target: { value: '3' } });
    fireEvent.click(calculateButton);
    
    expect(screen.getByText('Result: 8')).toBeInTheDocument();
  });

  it('shows error for invalid inputs', () => {
    render(<Calculator />);
    
    const firstInput = screen.getByPlaceholderText('Enter first number');
    const secondInput = screen.getByPlaceholderText('Enter second number');
    const calculateButton = screen.getByRole('button', { name: /calculate/i });
    
    fireEvent.change(firstInput, { target: { value: 'invalid' } });
    fireEvent.change(secondInput, { target: { value: '3' } });
    fireEvent.click(calculateButton);
    
    expect(screen.getByText(/Please enter valid numbers/)).toBeInTheDocument();
  });

  it('shows error for division by zero', () => {
    render(<Calculator />);
    
    const firstInput = screen.getByPlaceholderText('Enter first number');
    const secondInput = screen.getByPlaceholderText('Enter second number');
    const operationSelect = screen.getByRole('combobox');
    const calculateButton = screen.getByRole('button', { name: /calculate/i });
    
    fireEvent.change(firstInput, { target: { value: '10' } });
    fireEvent.change(secondInput, { target: { value: '0' } });
    fireEvent.change(operationSelect, { target: { value: 'divide' } });
    fireEvent.click(calculateButton);
    
    expect(screen.getByText(/Division by zero is not allowed/)).toBeInTheDocument();
  });
});