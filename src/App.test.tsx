import { render } from '@testing-library/react';
import { expect, test, vi } from 'vitest';

import App from './App';

// WebGL/Three.js não existe no jsdom (vi.mock é içado para o topo pelo Vitest)
vi.mock('./components/hero/HeroScene', () => ({ default: () => null }));

test('renderiza sem erros', () => {
  const { baseElement } = render(<App />);
  expect(baseElement).toBeDefined();
});
