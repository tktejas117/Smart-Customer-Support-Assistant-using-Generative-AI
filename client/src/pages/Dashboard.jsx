import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const sentimentStyles = {
  positive: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
  neutral: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
  negative: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
};

const priorityStyles = {
  low: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100',
  medium: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200',
  high: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-200',
  urgent: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
};

const statusOptions = [
  { value: 'open', label: 'Open' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'closed', label: 'Closed' },
];

const formatDate = (value) => {
  if (!value) return '-';
  return new Date(value).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
};

const Dashboard = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const apiUrl = import.meta.env.VITE_API_BASE_URL ?? '';

  const fetchTickets = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.get(`${apiUrl}/api/tickets`);
      setTickets(response.data.data || []);
    } catch (fetchError) {
      setError(
        fetchError.response?.data?.message || fetchError.message || 'Failed to load tickets.',
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ticketCount = useMemo(() => tickets.length, [tickets]);

  const handleStatusChange = async (ticketId, value) => {
    const snapshot = [...tickets];
    const updatedTickets = tickets.map((ticket) =>
      ticket._id === ticketId ? { ...ticket, status: value } : ticket,
    );

    setTickets(updatedTickets);
    setUpdatingId(ticketId);
    setError(null);

    try {
      await axios.put(`${apiUrl}/api/tickets/${ticketId}`, { status: value });
    } catch (updateError) {
      setError(updateError.response?.data?.message || 'Unable to update status.');
      setTickets(snapshot);
    } finally {
      setUpdatingId(null);
    }
  };

  const badgeClass = (type, value) => {
    if (type === 'sentiment') {
      return sentimentStyles[value] ?? sentimentStyles.neutral;
    }
    if (type === 'priority') {
      return priorityStyles[value] ?? priorityStyles.medium;
    }
    return '';
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl shadow-slate-200/40 dark:shadow-slate-950/40 ring-1 ring-slate-200 dark:ring-slate-800">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">Admin Dashboard</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Support Tickets Overview</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">
                Manage ticket sentiment, priority, AI summaries, and ticket status from one responsive dashboard.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Total Tickets</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{ticketCount}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Open Tickets</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{tickets.filter((ticket) => ticket.status === 'open').length}</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">AI Summaries</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{tickets.filter((ticket) => ticket.aiSummary).length}</p>
              </div>
            </div>
          </div>
        </header>

        <section className="rounded-3xl bg-white dark:bg-slate-900 p-6 shadow-xl shadow-slate-200/40 dark:shadow-slate-950/40 ring-1 ring-slate-200 dark:ring-slate-800">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Ticket queue</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Responsive card and table view with sentiment, priority, and AI summary preview.</p>
            </div>

            {loading && (
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <svg className="h-4 w-4 animate-spin text-slate-600 dark:text-slate-300" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
                Loading tickets...
              </div>
            )}
          </div>

          {error && (
            <div className="mb-6 rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-200">
              {error}
            </div>
          )}

          {!loading && tickets.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
              No tickets available yet. Create a ticket to see it listed here.
            </div>
          )}

          {tickets.length > 0 && (
            <div className="space-y-6">
              <div className="hidden md:block overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-700">
                <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
                  <thead className="bg-slate-50 text-left text-xs uppercase tracking-[0.16em] text-slate-500 dark:bg-slate-950 dark:text-slate-400">
                    <tr>
                      <th className="px-6 py-4">Ticket</th>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Sentiment</th>
                      <th className="px-6 py-4">Priority</th>
                      <th className="px-6 py-4">Summary</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                    {tickets.map((ticket) => (
                      <tr key={ticket._id} className="group hover:bg-slate-50 dark:hover:bg-slate-800">
                        <Link to={`/tickets/${ticket._id}`} className="contents">
                          <td className="whitespace-nowrap px-6 py-5">
                            <div className="max-w-xs truncate text-sm font-semibold text-slate-900 dark:text-white">{ticket.title}</div>
                            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 truncate">{ticket.description}</div>
                          </td>
                          <td className="px-6 py-5 text-sm text-slate-700 dark:text-slate-300">
                            <div>{ticket.customerName}</div>
                            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{ticket.email}</div>
                          </td>
                          <td className="px-6 py-5">
                            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass('sentiment', ticket.sentiment)}`}>
                              {ticket.sentiment ?? 'neutral'}
                            </span>
                          </td>
                          <td className="px-6 py-5">
                            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass('priority', ticket.priority)}`}>
                              {ticket.priority ?? 'medium'}
                            </span>
                          </td>
                          <td className="px-6 py-5 text-sm leading-6 text-slate-600 dark:text-slate-400">
                            {ticket.aiSummary ? ticket.aiSummary.slice(0, 95) + (ticket.aiSummary.length > 95 ? '…' : '') : 'No summary available'}
                          </td>
                          <td className="px-6 py-5">
                            <select
                              value={ticket.status}
                              onChange={(event) => handleStatusChange(ticket._id, event.target.value)}
                              onClick={(event) => event.stopPropagation()}
                              disabled={updatingId === ticket._id}
                              className="w-full rounded-2xl border border-slate-300 bg-white py-2 px-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                            >
                              {statusOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-6 py-5 text-sm text-slate-500 dark:text-slate-400">{formatDate(ticket.createdAt)}</td>
                        </Link>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid gap-6 md:hidden">
                {tickets.map((ticket) => (
                  <Link
                    key={ticket._id}
                    to={`/tickets/${ticket._id}`}
                    className="group block rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm shadow-slate-200/50 transition hover:border-sky-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:shadow-slate-950/20 dark:hover:border-sky-500 dark:hover:bg-slate-800"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-2">
                        <div className="text-lg font-semibold text-slate-900 dark:text-white">{ticket.title}</div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{ticket.description}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass('sentiment', ticket.sentiment)}`}>
                          {ticket.sentiment ?? 'neutral'}
                        </span>
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass('priority', ticket.priority)}`}>
                          {ticket.priority ?? 'medium'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-3xl bg-white dark:bg-slate-950 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Customer</p>
                        <p className="mt-2 text-sm font-medium text-slate-900 dark:text-white">{ticket.customerName}</p>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{ticket.email}</p>
                      </div>
                      <div className="rounded-3xl bg-white dark:bg-slate-950 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Created</p>
                        <p className="mt-2 text-sm text-slate-900 dark:text-white">{formatDate(ticket.createdAt)}</p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-3xl bg-white dark:bg-slate-950 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">AI Summary</p>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{ticket.aiSummary ?? 'No AI summary available'}</p>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">Status</label>
                      <select
                        value={ticket.status}
                        onChange={(event) => handleStatusChange(ticket._id, event.target.value)}
                        onClick={(event) => event.stopPropagation()}
                        disabled={updatingId === ticket._id}
                        className="mt-2 w-full rounded-2xl border border-slate-300 bg-white py-2 px-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:ring-sky-500/20"
                      >
                        {statusOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
