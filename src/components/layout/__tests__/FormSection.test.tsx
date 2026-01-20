import { screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { render } from '../../../test-utils/test-utils';
import { FormSection, FormRow, FormFieldWrapper } from '../FormSection';

describe('FormSection', () => {
  it('should render children without title', () => {
    render(
      <FormSection>
        <div>Test Content</div>
      </FormSection>
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should render with title', () => {
    render(
      <FormSection title="Test Section">
        <div>Test Content</div>
      </FormSection>
    );

    expect(screen.getByText('Test Section')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should render with divider when showDivider is true', () => {
    render(
      <FormSection showDivider>
        <div>Test Content</div>
      </FormSection>
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should render with custom spacing', () => {
    render(
      <FormSection spacing={5}>
        <div>Test Content</div>
      </FormSection>
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });
});

describe('FormRow', () => {
  it('should render children in a row layout', () => {
    render(
      <FormRow>
        <div>Item 1</div>
        <div>Item 2</div>
      </FormRow>
    );

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it('should render with custom spacing', () => {
    render(
      <FormRow spacing={4}>
        <div>Item 1</div>
        <div>Item 2</div>
      </FormRow>
    );

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });
});

describe('FormFieldWrapper', () => {
  it('should render children with flex styling', () => {
    render(
      <FormFieldWrapper>
        <div>Test Field</div>
      </FormFieldWrapper>
    );

    expect(screen.getByText('Test Field')).toBeInTheDocument();
  });

  it('should render with custom flex value', () => {
    render(
      <FormFieldWrapper flex={2}>
        <div>Test Field</div>
      </FormFieldWrapper>
    );

    expect(screen.getByText('Test Field')).toBeInTheDocument();
  });
});
