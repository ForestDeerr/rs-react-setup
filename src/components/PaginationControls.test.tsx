import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { PaginationControls } from './PaginationControls';

interface TestPageProps {
  totalPages: number;
}

function TestPage({ totalPages }: TestPageProps) {
  const location = useLocation();

  return (
    <>
      <PaginationControls totalPages={totalPages} />
      <output>{location.search}</output>
    </>
  );
}

function renderPagination(initialEntry: string, totalPages: number) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <TestPage totalPages={totalPages} />
    </MemoryRouter>,
  );
}

describe('PaginationControls', () => {
  it('disables Previous on the first page', () => {
    renderPagination('/characters?page=1', 5);

    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled();
    expect(screen.getByText('Page 1 / 5')).toBeInTheDocument();
  });

  it('changes to the next page and preserves search parameters', () => {
    renderPagination('/characters?page=1&search=Rick', 5);

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByText('Page 2 / 5')).toBeInTheDocument();
    expect(screen.getByText('?page=2&search=Rick')).toBeInTheDocument();
  });

  it('changes to the previous page', () => {
    renderPagination('/characters?page=2', 5);

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));

    expect(screen.getByText('Page 1 / 5')).toBeInTheDocument();
    expect(screen.getByText('?page=1')).toBeInTheDocument();
  });

  it('disables Next on the last page', () => {
    renderPagination('/characters?page=5', 5);

    expect(screen.getByRole('button', { name: 'Previous' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });
});
