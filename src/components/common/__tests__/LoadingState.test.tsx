import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { render } from '../../../test-utils/test-utils';
import { LoadingState } from '../LoadingState';

describe('LoadingState', () => {
  it('should render with default message', () => {
    render(<LoadingState />);

    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('should render with custom message', () => {
    render(<LoadingState message="Custom loading message" />);

    expect(screen.getByText('Custom loading message')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('should render with custom size', () => {
    render(<LoadingState size={60} />);

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toBeInTheDocument();
  });

  it('should render with custom height', () => {
    render(<LoadingState height="300px" />);

    expect(screen.getByText('Loading...')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('should render with all custom props', () => {
    render(
      <LoadingState 
        message="Processing data..." 
        size={80} 
        height="400px" 
      />
    );

    expect(screen.getByText('Processing data...')).toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });
});
