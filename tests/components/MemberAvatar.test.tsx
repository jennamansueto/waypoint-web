import { render, screen } from '@testing-library/react';
import { MemberAvatar } from '../../src/components/MemberAvatar';

describe('MemberAvatar', () => {
  it('shows initials for a name', () => {
    render(<MemberAvatar name="Sarah Chen" />);
    expect(screen.getByText('SC')).toBeInTheDocument();
  });

  it('handles single-word names', () => {
    render(<MemberAvatar name="Admin" />);
    expect(screen.getByText('A')).toBeInTheDocument();
  });

  it('truncates to 2 characters for long names', () => {
    render(<MemberAvatar name="Jean Luc Picard" />);
    expect(screen.getByText('JL')).toBeInTheDocument();
  });
});
