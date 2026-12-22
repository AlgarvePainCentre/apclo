import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CentrePage from './CentrePage';
import Contact from '../../contact/Contact';
import { centres } from '../../../data/centres';
import { painCentre } from '../../../data/centrePages/pain';
import { spineCentre } from '../../../data/centrePages/spine';
import { migraineCentre } from '../../../data/centrePages/migraine';

const pages = [painCentre, spineCentre, migraineCentre];

it('links the centre cards to exactly the pages that exist', () => {
  expect(centres.flatMap(({ path }) => path ?? []).sort()).toEqual(pages.map(({ path }) => path).sort());
});

describe.each(pages)('$name page', (centre) => {
  it('renders every section and is linked from the centre cards', () => {
    render(
      <MemoryRouter>
        <CentrePage centre={centre} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { level: 1, name: centre.name })).toBeInTheDocument();
    centre.sections.forEach(({ title }) => {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
    });
    expect(centres.find(({ slug }) => slug === centre.slug)?.path).toBe(centre.path);
  });

  it('names the centre in the contact message', () => {
    render(
      <MemoryRouter initialEntries={[`/contact?centre=${centre.slug}`]}>
        <Contact />
      </MemoryRouter>,
    );
    expect(screen.getByLabelText(/message/i).value).toContain(centres.find(({ slug }) => slug === centre.slug).name);
  });
});
