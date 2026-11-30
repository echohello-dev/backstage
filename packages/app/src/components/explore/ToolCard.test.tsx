import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderInTestApp } from '@backstage/test-utils';
import { ToolCard } from './ToolCard';
import { Tool } from './toolsConfig';

const tool: Tool = {
  id: 'github',
  name: 'GitHub',
  description: 'Source code management and code review',
  category: 'development',
  url: 'https://github.com',
};

describe('ToolCard destination links', () => {
  it('names the external destination and announces a safely opened new tab', async () => {
    const user = userEvent.setup();
    await renderInTestApp(<ToolCard tool={tool} />);

    const link = screen.getByRole('link', {
      name: 'Visit GitHub (opens in a new tab)',
    });
    expect(link).toHaveTextContent('Visit GitHub');
    expect(link).toHaveAttribute('href', 'https://github.com');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await user.tab();
    expect(link).toHaveFocus();
  });

  it('names the internal destination and keeps it in the same tab', async () => {
    const user = userEvent.setup();
    await renderInTestApp(
      <ToolCard
        tool={{ ...tool, name: 'Swagger UI', url: '/api-docs', isInternal: true }}
      />,
    );

    const link = screen.getByRole('link', { name: 'Open Swagger UI' });
    expect(link).toHaveTextContent('Open Swagger UI');
    expect(link).toHaveAttribute('href', '/api-docs');
    expect(link).toHaveAttribute('target', '_self');
    expect(link).not.toHaveAttribute('rel');
    await user.tab();
    expect(link).toHaveFocus();
  });
});
