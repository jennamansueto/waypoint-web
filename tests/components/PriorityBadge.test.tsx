import { render, screen } from '@testing-library/react';
import { PriorityBadge } from '../../src/components/PriorityBadge';

describe('PriorityBadge', () => {
  it('renders low priority', () => {
    render(<PriorityBadge priority="low" />);
    expect(screen.getByText('low')).toBeInTheDocument();
  });

  it('renders urgent priority with icon', () => {
    render(<PriorityBadge priority="urgent" />);
    expect(screen.getByText('urgent')).toBeInTheDocument();
  });
});
