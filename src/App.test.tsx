import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Industry chain stock dashboard', () => {
  it('shows the AI hardware chain by default without the stock list panel', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'AI硬件产业链' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /智能传感器/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /AI终端应用/ })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /关联股票/ })).not.toBeInTheDocument();
  });

  it('opens the selected node stock list and filters stocks by code', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /AI芯片设计/ }));
    expect(screen.getByRole('heading', { name: 'AI芯片设计 · 关联股票' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /688256 寒武纪/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /300474 景嘉微/ })).toBeInTheDocument();

    await user.type(screen.getByRole('searchbox', { name: '搜索股票' }), '300474');
    expect(screen.queryByRole('button', { name: /688256 寒武纪/ })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /300474 景嘉微/ })).toBeInTheDocument();
  });

  it('opens the stock drawer from the list and renders news in descending date order', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /AI服务器制造/ }));
    await user.click(screen.getByRole('button', { name: /601138 工业富联/ }));

    const drawer = screen.getByRole('dialog', { name: /工业富联详情/ });
    expect(within(drawer).getByText('601138')).toBeInTheDocument();
    expect(within(drawer).getByText('AI服务器制造')).toBeInTheDocument();

    const newsList = within(drawer).getByRole('list');
    const newsItems = within(newsList).getAllByRole('listitem');
    expect(newsItems[0]).toHaveTextContent('2026-06-20');
    expect(newsItems[1]).toHaveTextContent('2026-06-02');
  });

  it('opens watchlist stocks and shows empty node tags for unrelated stocks', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /603259 药明康德/ }));

    const drawer = screen.getByRole('dialog', { name: /药明康德详情/ });
    expect(within(drawer).getByText('暂无关联节点')).toBeInTheDocument();
  });

  it('clicks a drawer node tag to highlight that node and update the stock list', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /002594 比亚迪/ }));
    const drawer = screen.getByRole('dialog', { name: /比亚迪详情/ });

    await user.click(within(drawer).getByRole('button', { name: 'AI终端应用' }));

    const selectedNodeButton = screen
      .getAllByRole('button', { name: 'AI终端应用' })
      .find((button) => !drawer.contains(button));

    expect(selectedNodeButton).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('heading', { name: 'AI终端应用 · 关联股票' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /002594 比亚迪/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /603986 兆易创新/ })).toBeInTheDocument();
  });
});
