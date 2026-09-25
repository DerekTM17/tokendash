import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import UnpricedNotice from '../src/components/UnpricedNotice';

describe('UnpricedNotice', () => {
  it('renders nothing when every model is priced', () => {
    const { container } = render(<UnpricedNotice unpriced={{}} />);
    expect(container.innerHTML).toBe('');
  });

  it('tolerates a tokens.json from before the field existed', () => {
    const { container } = render(<UnpricedNotice unpriced={undefined} />);
    expect(container.innerHTML).toBe('');
  });

  it('names the model, its size, and says the cost is counted as $0', () => {
    render(<UnpricedNotice unpriced={{ 'gpt-6-astra': { sessions: 9, tokens: 136556420 } }} />);
    const alert = screen.getByRole('alert');
    expect(alert.textContent).toMatch(/a model has no price/i);
    expect(alert.textContent).toMatch(/gpt-6-astra/);
    expect(alert.textContent).toMatch(/9 sessions, 136\.6M tokens/);
    expect(alert.textContent).toMatch(/counted as \$0/);
  });

  it('lists every unpriced model and singularises one session', () => {
    render(<UnpricedNotice unpriced={{
      'claude-opus-5-6': { sessions: 1, tokens: 5000 },
      'gpt-7': { sessions: 3, tokens: 2000000 },
    }} />);
    const text = screen.getByRole('alert').textContent;
    expect(text).toMatch(/2 models have no price/i);
    expect(text).toMatch(/claude-opus-5-6.*1 session,/);
    expect(text).toMatch(/gpt-7.*3 sessions/);
  });
});
