import React from 'react';
import DataTable from '@/components/DataTable';
import { cn } from '@/lib/utils';

// Coin overview skeleton fallback matching #coin-overview-fallback styles
export const CoinOverviewFallBack = () => {
  return (
    <div id="coin-overview-fallback">
      <div className="header pt-2 flex items-center gap-3">
        <div className={cn('size-14 rounded-full bg-dark-400/60 animate-pulse')} />
        <div className="info space-y-2">
          <div className="h-3 w-40 rounded bg-dark-400/60 animate-pulse" />
          <div className="h-6 w-52 rounded bg-dark-400/60 animate-pulse" />
        </div>
      </div>
    </div>
  );
};

// Trending coins skeleton fallback matching #trending-coins-fallback styles
export const TrendingCoinsFallBack = () => {
  // Build placeholder columns to mirror the real table layout
  const columns: DataTableColumn<{}>[] = [
    {
      header: 'Name',
      cell: () => (
        <div className="flex items-center gap-2">
          <div className="size-9 rounded-full bg-dark-400/60 animate-pulse" />
          <div className="h-3 w-28 rounded bg-dark-400/60 animate-pulse" />
        </div>
      ),
    },
    {
      header: '24h Change',
      cell: () => <div className="h-3 w-16 rounded bg-dark-400/60 animate-pulse" />,
    },
    {
      header: 'Price',
      cell: () => <div className="h-3 w-20 rounded bg-dark-400/60 animate-pulse" />,
    },
  ];

  const placeholderRows = Array.from({ length: 6 }, () => ({}));

  return (
    <div id="trending-coinds-fallback">
      <h4 className="mb-2">Trending Coins</h4>
      <DataTable<{}>
        data={placeholderRows}
        columns={columns}
        rowKey={(_, i) => i}
        headerCellClassName="py-3!"
        bodyCellClassName="py-2"
      />
    </div>
  );
};

export default CoinOverviewFallBack;
