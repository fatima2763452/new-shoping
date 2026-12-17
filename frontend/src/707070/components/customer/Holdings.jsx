import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import HoldingReceipt from './HoldingReceipt';

const getAvatarColor = (symbol) => {
  const colors = [
    { bg: 'bg-blue-600', border: 'border-l-blue-500' },
    { bg: 'bg-purple-600', border: 'border-l-purple-500' },
    { bg: 'bg-orange-600', border: 'border-l-orange-500' },
    { bg: 'bg-emerald-600', border: 'border-l-emerald-500' },
    { bg: 'bg-rose-600', border: 'border-l-rose-500' },
    { bg: 'bg-amber-600', border: 'border-l-amber-500' },
    { bg: 'bg-cyan-600', border: 'border-l-cyan-500' }
  ];
  const charSum = (symbol || '').split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[charSum % colors.length];
};

const Holdings = ({ customer, onEditRequest }) => {
  const [holdings, setHoldings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    fetchHoldings();
  }, [customer._id]);

  const fetchHoldings = async () => {
    try {
      setIsLoading(true);
      const { data } = await api.get(`/trades/holdings/${customer._id}`);
      const sorted = (data || []).sort((a, b) => new Date(b.lastUpdated || b.createdAt || b.date || 0) - new Date(a.lastUpdated || a.createdAt || a.date || 0));
      setHoldings(sorted);
    } catch (err) {
      console.error(err);
      setError('Failed to load holdings.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id, symbol) => {
    if (!window.confirm(`Are you sure you want to delete this entry for ${symbol}?`)) return;
    try {
      await api.delete(`/trades/holdings/${customer._id}/${id}`);
      fetchHoldings();
    } catch (err) {
      console.error(err);
      showToast('Failed to delete holding');
    }
  };

  const toggleSelection = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === holdings.length && holdings.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(holdings.map(h => h._id));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} trade entries?`)) return;
    try {
      await api.post(`/trades/holdings/bulk-delete`, { ids: selectedIds });
      setSelectedIds([]);
      setIsSelectionMode(false);
      fetchHoldings();
    } catch (err) {
      console.error(err);
      showToast('Failed to delete holdings');
    }
  };

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);

  const totalEquity = holdings.reduce((sum, item) => sum + item.totalValue, 0);
  const totalUpnl = holdings.reduce((sum, item) => sum + item.upnl, 0);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative">

      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-[200] flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg border animate-in slide-in-from-top-2 fade-in ${toast.type === 'error' ? 'bg-rose-950/90 border-rose-900/50 text-rose-200' : 'bg-emerald-950/90 border-emerald-900/50 text-emerald-200'}`}>
          <span className="material-symbols-outlined text-[20px]">{toast.type === 'error' ? 'error' : 'check_circle'}</span>
          <span className="text-sm font-bold">{toast.message}</span>
        </div>
      )}

      {/* Sticky Top Section */}
      <div className="sticky top-[-16px] pt-4 bg-slate-950 z-20 pb-2 mb-2">
        {/* Total Equity Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
          {/* Faint wallet icon in background */}
          <span className="material-symbols-outlined absolute right-[-10px] top-4 text-[80px] text-slate-800/30 rotate-[-10deg] pointer-events-none">account_balance_wallet</span>

          <div className="relative z-10">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Equity (INR)</h3>
            <div className="text-3xl font-bold text-white mb-3 tracking-tight">{formatCurrency(totalEquity)}</div>
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${totalUpnl >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                <span className="material-symbols-outlined text-[12px]">{totalUpnl >= 0 ? 'trending_up' : 'trending_down'}</span>
                {totalUpnl >= 0 ? '+' : ''}{formatCurrency(totalUpnl)}
              </span>
            </div>
          </div>
        </div>

        {/* Active Holdings Header */}
        <div className="flex items-center justify-between pt-4 pb-1">
          <div className="flex items-center gap-2 text-slate-200 font-bold text-[11px] tracking-widest uppercase">
            <span className="material-symbols-outlined text-[16px]">table_chart</span>
            ACTIVE HOLDINGS ({holdings.length})
          </div>
          <div className="flex items-center gap-4">
            {isSelectionMode ? (
              <>
                {holdings.length > 0 && (
                  <label className="flex items-center gap-1.5 cursor-pointer text-[10px] font-bold text-slate-400 hover:text-slate-200">
                    <input
                      type="checkbox"
                      checked={selectedIds.length === holdings.length && holdings.length > 0}
                      onChange={toggleSelectAll}
                      className="w-3.5 h-3.5 rounded border-slate-700 bg-slate-800 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-900"
                    />
                    ALL
                  </label>
                )}
                {selectedIds.length > 0 ? (
                  <button onClick={handleBulkDelete} className="flex items-center gap-1 text-rose-400 hover:text-rose-300 transition-colors text-[11px] font-bold uppercase tracking-wider">
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                    DELETE ({selectedIds.length})
                  </button>
                ) : (
                  <button onClick={() => { setIsSelectionMode(false); setSelectedIds([]); }} className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-wider">
                    <span className="material-symbols-outlined text-[16px]">close</span>
                    CANCEL
                  </button>
                )}
              </>
            ) : (
              <>
                <button onClick={() => setIsSelectionMode(true)} className="flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors text-[11px] font-bold uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[16px]">checklist</span>
                  SELECT
                </button>

              </>
            )}
          </div>
        </div>

        {/* Fading bottom edge for sticky header */}
        <div className="absolute bottom-[-16px] left-0 w-full h-4 bg-gradient-to-b from-slate-950 to-transparent pointer-events-none"></div>
      </div>

      {/* Holdings List */}
      <div className="border-t border-slate-800/80 mb-4">
        {isLoading ? (
          // Skeleton Loader
          [1, 2, 3].map((i) => (
            <div key={i} className="border-b border-slate-800/80 py-3.5">
              <div className="flex justify-between items-center mb-1.5">
                <div className="w-40 h-4 bg-slate-800 rounded animate-pulse"></div>
                <div className="w-20 h-4 bg-slate-800 rounded animate-pulse"></div>
              </div>
              <div className="flex justify-between items-center mb-2">
                <div className="w-28 h-3 bg-slate-800 rounded animate-pulse"></div>
                <div className="w-24 h-3 bg-slate-800 rounded animate-pulse"></div>
              </div>
              <div className="flex justify-between items-center">
                <div className="w-24 h-4 bg-slate-800 rounded animate-pulse"></div>
              </div>
            </div>
          ))
        ) : !error && holdings.length === 0 && (
          <div className="text-center py-12 flex flex-col items-center justify-center border-b border-slate-800/80 text-slate-400">
            <span className="material-symbols-outlined text-4xl mb-2 text-slate-700">inventory_2</span>
            <p className="text-slate-300 font-medium">No active holdings found.</p>
            <p className="text-xs text-slate-600 mt-1">Submit an Entry Order to start building a portfolio.</p>
          </div>
        )}

        {holdings.map((item) => {
          const isBuy = (item.type || '').toLowerCase() === 'buy';
          const costBasis = (item.avgCost || 0) * (item.netQty || 0);
          const pnlPct = costBasis > 0 ? ((item.upnl || 0) / costBasis) * 100 : 0;
          return (
            <div
              key={item._id}
              onClick={() => setExpandedCard(expandedCard === item._id ? null : item._id)}
              className="border-b border-slate-800/80 py-3.5 cursor-pointer hover:bg-slate-900/30 transition-colors select-none"
            >
              <div className="flex items-start gap-2.5">
                {isSelectionMode && (
                  <div className="pt-1" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(item._id)}
                      onChange={() => toggleSelection(item._id)}
                      className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-blue-500 focus:ring-blue-500 focus:ring-offset-slate-900"
                    />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  {/* Row 1: Symbol & P/L */}
                  <div className="flex justify-between items-baseline gap-2">
                    <span className="font-medium text-slate-100 text-[15px] truncate">{item.symbol}</span>
                    <span className={`font-semibold text-[15px] shrink-0 ${item.upnl >= 0 ? 'text-emerald-400' : 'text-rose-500'}`}>
                      {item.upnl >= 0 ? '+' : ''}{formatCurrency(item.upnl)}
                    </span>
                  </div>

                  {/* Row 2: Qty & Avg | LTP & % */}
                  <div className="flex justify-between items-center gap-2 mt-1 text-[12px] text-slate-400">
                    <div>
                      Qty {(item.netQty || 0).toLocaleString()} • Avg {formatCurrency(item.avgCost)}
                    </div>
                    <div className="text-right shrink-0">
                      <span>LTP {formatCurrency(item.lastPrice)}</span>
                      {costBasis > 0 && (
                        <span className={`ml-1 ${pnlPct >= 0 ? 'text-emerald-400' : 'text-rose-500'}`}>
                          ({pnlPct >= 0 ? '+' : ''}{pnlPct.toFixed(2)}%)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Row 3: Badges */}
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider ${isBuy ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                      }`}>
                      {item.type}
                    </span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-slate-800 text-slate-300">
                      {(item.tradeType || 'INTRADAY').toUpperCase() === 'DELIVERY' ? 'DEL' : 'INT'}
                    </span>
                    <span className="text-[11px] text-slate-500 ml-1">
                      (Val {formatCurrency(item.totalValue)})
                    </span>
                  </div>
                </div>
              </div>

              {/* Smoothly Expandable Action Panel */}
              <div className={`grid-animate transition-all duration-300 ease-in-out ${expandedCard === item._id ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0 mt-0'}`}>
                <div className="overflow-hidden">
                  <div className="flex gap-2 pt-2.5 border-t border-slate-800/60">
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedReceipt(item); }}
                      className="flex-grow bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors text-xs font-bold whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[16px]">receipt_long</span>
                      RECEIPT
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(item._id, item.symbol); }}
                      className="flex-grow bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors text-xs font-bold whitespace-nowrap"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                      DELETE
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Receipt Overlay */}
      {selectedReceipt && (
        <HoldingReceipt
          customer={customer}
          holding={selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
          onEdit={async (updatedData) => {
            try {
              await api.put(`/trades/holdings/edit/${customer._id}/${selectedReceipt.symbol}`, {
                ...updatedData,
                entryId: selectedReceipt._id
              });
              fetchHoldings();
              setSelectedReceipt(null);
            } catch (err) {
              console.error(err);
              showToast(err.response?.data?.message || 'Failed to update holding', 'error');
            }
          }}
        />
      )}
    </div>
  );
};

export default Holdings;
