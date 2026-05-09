import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const TicketDetails = () => {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000';

  useEffect(() => {
    const fetchTicket = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${apiUrl}/api/tickets/${id}`);
        setTicket(response.data.data);
      } catch (fetchError) {
        setError(fetchError.response?.data?.message || 'Unable to load ticket details.');
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [apiUrl, id]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex items-center justify-between gap-4 rounded-3xl bg-white dark:bg-slate-900 p-6 shadow-xl shadow-slate-200/40 dark:shadow-slate-950/40 ring-1 ring-slate-200 dark:ring-slate-800">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400">Ticket details</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">View support ticket</h1>
          </div>
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center rounded-3xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            Back to dashboard
          </Link>
        </div>

        {loading && (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 py-12 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
            Loading ticket details...
          </div>
        )}

        {error && (
          <div className="rounded-3xl border border-rose-200 bg-rose-50 px-6 py-4 text-sm text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-200">
            {error}
          </div>
        )}

        {!loading && ticket && (
          <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 shadow-xl shadow-slate-200/40 dark:shadow-slate-950/40 ring-1 ring-slate-200 dark:ring-slate-800">
            <div className="grid gap-6 lg:grid-cols-[1.75fr_1fr]">
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Subject</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{ticket.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{ticket.description}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Customer</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{ticket.customerName}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{ticket.email}</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Status</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{ticket.status}</p>
                    <p className="mt-4 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Priority</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{ticket.priority}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">AI Summary</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{ticket.aiSummary || 'No AI summary available.'}</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-950">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">AI Reply</p>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{ticket.aiReply || 'No AI reply generated yet.'}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketDetails;
