import { useCallback, useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Check,
  Clock,
  ExternalLink,
  ImagePlus,
  Inbox,
  Loader2,
  LogIn,
  LogOut,
  MapPin,
  MessageCircle,
  PhoneCall,
  Plus,
  RefreshCw,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { DAYS } from '../config/business.js';
import { AuthProvider, useAuth } from '../contexts/AuthContext';
import { useSeo } from '../hooks/useSeo';
import { useSiteData, type Area, type Profile, type Testimonial, type Vehicle } from '../hooks/useSiteData';
import { apiFetch } from '../lib/api';
import { formatDateLong, formatDateTime, formatPhoneDisplay, telHref, waHref } from '../lib/format';
import supabase, { isAuthConfigured } from '../lib/supabase';

type Enquiry = {
  id: number;
  name: string;
  phone: string;
  phone_e164: string;
  service: string | null;
  pickup: string;
  destination: string;
  goods: string;
  preferred_date: string | null;
  requirements: string | null;
  status: string;
  created_at: string;
};

type Tab = 'enquiries' | 'testimonials' | 'profile' | 'areas' | 'gallery';

type ProfileForm = {
  phone: string;
  whatsapp: string;
  email: string;
  address_line: string;
  address_locality: string;
  address_region: string;
  address_postal_code: string;
  maps_url: string;
  hours_note: string;
  hours: { day: string; closed: boolean; open: string; close: string }[];
};

const TABS: { key: Tab; label: string; icon: typeof Inbox }[] = [
  { key: 'enquiries', label: 'Enquiries', icon: Inbox },
  { key: 'testimonials', label: 'Testimonials', icon: Star },
  { key: 'profile', label: 'Business info', icon: Building2 },
  { key: 'areas', label: 'Service areas', icon: MapPin },
  { key: 'gallery', label: 'Gallery', icon: ImagePlus },
];

const STATUS_LABEL: Record<string, string> = { new: 'New', contacted: 'Contacted', closed: 'Closed' };
const STATUS_STYLE: Record<string, string> = {
  new: 'bg-brand-red-light text-brand-red-dark',
  contacted: 'bg-brand-yellow-light text-navy-950',
  closed: 'bg-navy-50 text-navy-800',
};

function profileToForm(p: Partial<Profile>): ProfileForm {
  const hours = Array.isArray(p.hours) ? p.hours : [];
  return {
    phone: p.phone || '',
    whatsapp: p.whatsapp || '',
    email: p.email || '',
    address_line: p.address_line || '',
    address_locality: p.address_locality || '',
    address_region: p.address_region || '',
    address_postal_code: p.address_postal_code || '',
    maps_url: p.maps_url || '',
    hours_note: p.hours_note || '',
    hours: DAYS.map((day) => {
      const h = hours.find((x) => x.day === day);
      return { day, closed: !h, open: h?.open || '09:00', close: h?.close || '20:00' };
    }),
  };
}

function AdminField({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

function Notice({ tone, children }: { tone: 'ok' | 'error'; children: ReactNode }) {
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`rounded-xl border p-3.5 text-sm font-medium ${
        tone === 'error'
          ? 'border-brand-red/30 bg-brand-red-light text-brand-red-dark'
          : 'border-wa/30 bg-[#eef8f2] text-navy-950'
      }`}
    >
      {children}
    </div>
  );
}

function LoginView() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!supabase) return;
    setBusy(true);
    const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (authError) setError('Sign in failed. Please check the email address and password.');
  };

  return (
    <section className="bg-surface py-14 sm:py-20">
      <div className="container-x">
        <div className="card mx-auto max-w-md p-6 sm:p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-brand-yellow">
            <LogIn className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-3xl font-bold text-navy-950">Owner sign in</h1>
          <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
            This private dashboard lets the owner of Jaiswal Tempo Service manage enquiries, testimonials, business
            hours, service areas and gallery images.
          </p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            {error ? <Notice tone="error">{error}</Notice> : null}
            <AdminField label="Email address">
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field-input"
              />
            </AdminField>
            <AdminField label="Password">
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field-input"
              />
            </AdminField>
            <button type="submit" disabled={busy} className="btn btn-navy btn-lg w-full">
              {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <LogIn className="h-5 w-5" aria-hidden="true" />}
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Access is limited to the account created for the business owner. If you need help signing in, contact your
            website administrator. <Link to="/" className="font-semibold text-navy-900 underline">Back to website</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

function Dashboard({ token, email }: { token: string; email: string }) {
  const site = useSiteData();
  const [tab, setTab] = useState<Tab>('enquiries');
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [profileForm, setProfileForm] = useState<ProfileForm>(() => profileToForm(site.profile));
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'contacted' | 'closed'>('all');

  // Testimonial form
  const [tForm, setTForm] = useState({ author_name: '', location: '', rating: '5', quote: '', is_published: true });
  // Area form
  const [aForm, setAForm] = useState({ name: '', kind: 'locality', note: '', is_published: true });
  // Vehicle form
  const [vForm, setVForm] = useState({ name: '', description: '', alt_text: '', image_url: '', is_published: true });
  const [uploading, setUploading] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [enq, tes, ar, veh, prof] = await Promise.all([
        apiFetch<Enquiry[]>('/api/enquiries', {}, token),
        apiFetch<Testimonial[]>('/api/testimonials?all=1', {}, token),
        apiFetch<Area[]>('/api/service-areas?all=1', {}, token),
        apiFetch<Vehicle[]>('/api/vehicles?all=1', {}, token),
        apiFetch<Profile>('/api/profile', {}, token),
      ]);
      setEnquiries(enq);
      setTestimonials(tes);
      setAreas(ar);
      setVehicles(veh);
      setProfileForm(profileToForm(prof));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const flash = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 4000);
  };

  const run = async (action: () => Promise<unknown>, successMessage: string) => {
    setBusy(true);
    setError('');
    try {
      await action();
      await loadAll();
      await site.refresh();
      flash(successMessage);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
  };

  // ---------- Enquiries ----------
  const filteredEnquiries = enquiries.filter((e) => statusFilter === 'all' || e.status === statusFilter);
  const newCount = enquiries.filter((e) => e.status === 'new').length;

  const updateEnquiry = (id: number, status: string) =>
    run(() => apiFetch('/api/enquiries', { method: 'PUT', body: JSON.stringify({ id, status }) }, token), 'Enquiry status updated.');

  const deleteEnquiry = (id: number) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    void run(() => apiFetch('/api/enquiries', { method: 'DELETE', body: JSON.stringify({ id }) }, token), 'Enquiry deleted.');
  };

  // ---------- Testimonials ----------
  const addTestimonial = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await apiFetch(
        '/api/testimonials',
        {
          method: 'POST',
          body: JSON.stringify({
            author_name: tForm.author_name,
            location: tForm.location,
            rating: tForm.rating ? Number(tForm.rating) : null,
            quote: tForm.quote,
            is_published: tForm.is_published,
          }),
        },
        token,
      );
      setTForm({ author_name: '', location: '', rating: '5', quote: '', is_published: true });
    }, 'Testimonial added.');
  };

  const toggleTestimonial = (t: Testimonial) =>
    run(
      () => apiFetch('/api/testimonials', { method: 'PUT', body: JSON.stringify({ id: t.id, is_published: !t.is_published }) }, token),
      t.is_published ? 'Testimonial unpublished.' : 'Testimonial published.',
    );

  const deleteTestimonial = (id: number) => {
    if (!window.confirm('Delete this testimonial permanently?')) return;
    void run(() => apiFetch('/api/testimonials', { method: 'DELETE', body: JSON.stringify({ id }) }, token), 'Testimonial deleted.');
  };

  // ---------- Profile ----------
  const saveProfile = (e: FormEvent) => {
    e.preventDefault();
    void run(
      () =>
        apiFetch(
          '/api/profile',
          {
            method: 'PUT',
            body: JSON.stringify({
              ...profileForm,
              hours: profileForm.hours.filter((h) => !h.closed).map(({ day, open, close }) => ({ day, open, close })),
            }),
          },
          token,
        ),
      'Business information saved.',
    );
  };

  // ---------- Areas ----------
  const addArea = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await apiFetch('/api/service-areas', { method: 'POST', body: JSON.stringify(aForm) }, token);
      setAForm({ name: '', kind: 'locality', note: '', is_published: true });
    }, 'Service area added.');
  };

  const toggleArea = (a: Area) =>
    run(
      () => apiFetch('/api/service-areas', { method: 'PUT', body: JSON.stringify({ id: a.id, is_published: !a.is_published }) }, token),
      a.is_published ? 'Area hidden from the website.' : 'Area published on the website.',
    );

  const deleteArea = (id: number) => {
    if (!window.confirm('Delete this service area?')) return;
    void run(() => apiFetch('/api/service-areas', { method: 'DELETE', body: JSON.stringify({ id }) }, token), 'Service area deleted.');
  };

  // ---------- Vehicles ----------
  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setError('Image is larger than 4 MB. Please choose a smaller image.');
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = String(reader.result).split(',')[1];
      setUploading(true);
      setError('');
      try {
        const res = await apiFetch<{ url: string }>(
          '/api/upload',
          { method: 'POST', body: JSON.stringify({ fileName: file.name, fileBase64: base64, contentType: file.type }) },
          token,
        );
        setVForm((v) => ({ ...v, image_url: res.url }));
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Image upload failed.');
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const addVehicle = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await apiFetch('/api/vehicles', { method: 'POST', body: JSON.stringify(vForm) }, token);
      setVForm({ name: '', description: '', alt_text: '', image_url: '', is_published: true });
    }, 'Gallery item added.');
  };

  const toggleVehicle = (v: Vehicle) =>
    run(
      () => apiFetch('/api/vehicles', { method: 'PUT', body: JSON.stringify({ id: v.id, is_published: !v.is_published }) }, token),
      v.is_published ? 'Gallery item hidden.' : 'Gallery item published.',
    );

  const deleteVehicle = (id: number) => {
    if (!window.confirm('Delete this gallery item?')) return;
    void run(() => apiFetch('/api/vehicles', { method: 'DELETE', body: JSON.stringify({ id }) }, token), 'Gallery item deleted.');
  };

  return (
    <section className="bg-surface py-8 sm:py-12">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="eyebrow text-brand-red">Private area</p>
            <h1 className="h2 mt-1">Owner Dashboard</h1>
            <p className="mt-1 text-sm text-muted">
              Signed in as <span className="font-semibold text-navy-950">{email}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/" className="btn btn-outline btn-sm">
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> View website
            </Link>
            <button type="button" onClick={() => void loadAll()} className="btn btn-outline btn-sm" disabled={loading || busy}>
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" /> Refresh
            </button>
            <button type="button" onClick={() => void signOut()} className="btn btn-navy btn-sm">
              <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
            </button>
          </div>
        </div>

        <nav aria-label="Dashboard sections" className="mt-6 flex flex-wrap gap-2">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                aria-current={active ? 'true' : undefined}
                onClick={() => setTab(t.key)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-line bg-white text-navy-950 hover:border-navy-900/30 hover:bg-navy-50'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-brand-yellow' : 'text-brand-red'}`} aria-hidden="true" />
                {t.label}
                {t.key === 'enquiries' && newCount > 0 ? (
                  <span className="rounded-full bg-brand-red px-2 py-0.5 text-[11px] font-bold text-white">{newCount}</span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="mt-5 space-y-3">
          {error ? <Notice tone="error">{error}</Notice> : null}
          {notice ? <Notice tone="ok">{notice}</Notice> : null}
        </div>

        {loading ? (
          <div className="mt-6 flex items-center gap-2 text-muted" role="status">
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Loading dashboard data…
          </div>
        ) : (
          <div className="mt-6">
            {/* ============================ ENQUIRIES ============================ */}
            {tab === 'enquiries' ? (
              <div className="card p-5 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy-950">Customer enquiries</h2>
                    <p className="text-sm text-muted">Enquiries submitted through the website enquiry form.</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(['all', 'new', 'contacted', 'closed'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStatusFilter(s)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                          statusFilter === s ? 'bg-navy-900 text-white' : 'bg-navy-50 text-navy-900 hover:bg-navy-100'
                        }`}
                      >
                        {s === 'all' ? `All (${enquiries.length})` : `${STATUS_LABEL[s]} (${enquiries.filter((e) => e.status === s).length})`}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredEnquiries.length === 0 ? (
                  <p className="mt-6 rounded-2xl border border-dashed border-navy-900/20 bg-surface p-6 text-center text-muted">
                    No enquiries in this view yet. New website enquiries will appear here.
                  </p>
                ) : (
                  <ul className="mt-5 space-y-4">
                    {filteredEnquiries.map((e) => (
                      <li key={e.id} className="rounded-2xl border border-line p-4 sm:p-5">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="font-display text-xl font-bold leading-tight text-navy-950">
                              {e.name}{' '}
                              <span className="ml-1 align-middle font-sans text-xs font-semibold text-muted">JTS-{String(e.id).padStart(4, '0')}</span>
                            </p>
                            <p className="mt-0.5 text-xs text-muted">{formatDateTime(e.created_at)}</p>
                          </div>
                          <span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLE[e.status] || STATUS_STYLE.new}`}>
                            {STATUS_LABEL[e.status] || e.status}
                          </span>
                        </div>

                        <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                          <div>
                            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Phone</dt>
                            <dd>
                              <a href={telHref(e.phone_e164 || e.phone)} className="font-semibold text-brand-red hover:underline">
                                +91 {e.phone}
                              </a>
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Service</dt>
                            <dd className="text-navy-950">{e.service || '—'}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Pickup</dt>
                            <dd className="text-navy-950">{e.pickup}</dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Destination</dt>
                            <dd className="text-navy-950">{e.destination}</dd>
                          </div>
                          <div className="sm:col-span-2">
                            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Goods</dt>
                            <dd className="text-navy-950">{e.goods}</dd>
                          </div>
                          {e.preferred_date ? (
                            <div>
                              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Preferred date</dt>
                              <dd className="text-navy-950">{formatDateLong(e.preferred_date)}</dd>
                            </div>
                          ) : null}
                          {e.requirements ? (
                            <div className="sm:col-span-2">
                              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">Additional requirements</dt>
                              <dd className="text-navy-950">{e.requirements}</dd>
                            </div>
                          ) : null}
                        </dl>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <a href={telHref(e.phone_e164 || e.phone)} className="btn btn-outline btn-sm">
                            <PhoneCall className="h-4 w-4" aria-hidden="true" /> Call
                          </a>
                          <a
                            href={waHref(`91${e.phone}`, `Namaste ${e.name}, this is Jaiswal Tempo Service regarding your enquiry JTS-${String(e.id).padStart(4, '0')}.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-wa btn-sm"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp customer
                          </a>
                          {e.status !== 'contacted' ? (
                            <button type="button" className="btn btn-outline btn-sm" disabled={busy} onClick={() => void updateEnquiry(e.id, 'contacted')}>
                              <Check className="h-4 w-4" aria-hidden="true" /> Mark contacted
                            </button>
                          ) : null}
                          {e.status !== 'closed' ? (
                            <button type="button" className="btn btn-outline btn-sm" disabled={busy} onClick={() => void updateEnquiry(e.id, 'closed')}>
                              Mark closed
                            </button>
                          ) : (
                            <button type="button" className="btn btn-outline btn-sm" disabled={busy} onClick={() => void updateEnquiry(e.id, 'new')}>
                              Reopen
                            </button>
                          )}
                          <button type="button" className="btn btn-ghost btn-sm text-brand-red-dark" disabled={busy} onClick={() => deleteEnquiry(e.id)}>
                            <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null}

            {/* ============================ TESTIMONIALS ============================ */}
            {tab === 'testimonials' ? (
              <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
                <form onSubmit={addTestimonial} className="card h-fit space-y-4 p-5 sm:p-6">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy-950">Add a testimonial</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Only add feedback you actually received from a customer. Nothing is published until you tick
                      “Publish on website”.
                    </p>
                  </div>
                  <AdminField label="Customer name">
                    <input required className="field-input" value={tForm.author_name} onChange={(e) => setTForm({ ...tForm, author_name: e.target.value })} />
                  </AdminField>
                  <AdminField label="Locality (optional)">
                    <input className="field-input" value={tForm.location} onChange={(e) => setTForm({ ...tForm, location: e.target.value })} placeholder="e.g. Civil Line, Ayodhya" />
                  </AdminField>
                  <AdminField label="Rating">
                    <select className="field-input" value={tForm.rating} onChange={(e) => setTForm({ ...tForm, rating: e.target.value })}>
                      <option value="5">5 — Excellent</option>
                      <option value="4">4 — Good</option>
                      <option value="3">3 — Average</option>
                      <option value="2">2 — Poor</option>
                      <option value="1">1 — Very poor</option>
                      <option value="">No star rating</option>
                    </select>
                  </AdminField>
                  <AdminField label="Feedback text">
                    <textarea required rows={4} className="field-input" value={tForm.quote} onChange={(e) => setTForm({ ...tForm, quote: e.target.value })} />
                  </AdminField>
                  <label className="flex items-center gap-2 text-sm font-medium text-navy-950">
                    <input type="checkbox" className="h-4 w-4 accent-[#031564]" checked={tForm.is_published} onChange={(e) => setTForm({ ...tForm, is_published: e.target.checked })} />
                    Publish on website
                  </label>
                  <button type="submit" className="btn btn-red w-full" disabled={busy}>
                    <Plus className="h-4 w-4" aria-hidden="true" /> Add testimonial
                  </button>
                </form>

                <div className="card p-5 sm:p-6">
                  <h2 className="font-display text-2xl font-bold text-navy-950">Testimonials ({testimonials.length})</h2>
                  {testimonials.length === 0 ? (
                    <p className="mt-4 rounded-2xl border border-dashed border-navy-900/20 bg-surface p-6 text-center text-muted">
                      No testimonials yet. The website shows an honest “no reviews published yet” message until you add
                      genuine customer feedback here.
                    </p>
                  ) : (
                    <ul className="mt-4 space-y-3">
                      {testimonials.map((t) => (
                        <li key={t.id} className="rounded-2xl border border-line p-4">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <p className="font-semibold text-navy-950">
                                {t.author_name}
                                {t.location ? <span className="font-normal text-muted"> · {t.location}</span> : null}
                              </p>
                              <p className="text-xs text-muted">
                                {t.rating ? `${t.rating}/5 stars · ` : ''}
                                {formatDateTime(t.created_at)}
                              </p>
                            </div>
                            <span className={`rounded-full px-3 py-1 text-xs font-bold ${t.is_published ? 'bg-[#eef8f2] text-wa-dark' : 'bg-navy-50 text-navy-800'}`}>
                              {t.is_published ? 'Published' : 'Hidden'}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-ink">“{t.quote}”</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <button type="button" className="btn btn-outline btn-sm" disabled={busy} onClick={() => void toggleTestimonial(t)}>
                              {t.is_published ? 'Unpublish' : 'Publish'}
                            </button>
                            <button type="button" className="btn btn-ghost btn-sm text-brand-red-dark" disabled={busy} onClick={() => deleteTestimonial(t.id)}>
                              <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ) : null}

            {/* ============================ BUSINESS INFO ============================ */}
            {tab === 'profile' ? (
              <form onSubmit={saveProfile} className="card space-y-6 p-5 sm:p-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy-950">Business information</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    These details appear across the website. Business hours are shown as “not published yet” until you
                    add them here. After saving, the live website updates immediately; static SEO files refresh on the
                    next deployment.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <AdminField label="Phone (with country code)" hint="Example: +916306281618">
                    <input required className="field-input" value={profileForm.phone} onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })} />
                  </AdminField>
                  <AdminField label="WhatsApp number (digits only)" hint="Example: 916306281618">
                    <input required className="field-input" value={profileForm.whatsapp} onChange={(e) => setProfileForm({ ...profileForm, whatsapp: e.target.value })} />
                  </AdminField>
                  <AdminField label="Email (optional)">
                    <input type="email" className="field-input" value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} />
                  </AdminField>
                  <AdminField label="Address line">
                    <input required className="field-input" value={profileForm.address_line} onChange={(e) => setProfileForm({ ...profileForm, address_line: e.target.value })} />
                  </AdminField>
                  <AdminField label="Locality / city">
                    <input className="field-input" value={profileForm.address_locality} onChange={(e) => setProfileForm({ ...profileForm, address_locality: e.target.value })} />
                  </AdminField>
                  <AdminField label="State">
                    <input className="field-input" value={profileForm.address_region} onChange={(e) => setProfileForm({ ...profileForm, address_region: e.target.value })} />
                  </AdminField>
                  <AdminField label="PIN code">
                    <input className="field-input" value={profileForm.address_postal_code} onChange={(e) => setProfileForm({ ...profileForm, address_postal_code: e.target.value })} />
                  </AdminField>
                  <AdminField label="Google Maps link">
                    <input className="field-input sm:col-span-2" value={profileForm.maps_url} onChange={(e) => setProfileForm({ ...profileForm, maps_url: e.target.value })} />
                  </AdminField>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 font-display text-xl font-bold text-navy-950">
                    <Clock className="h-5 w-5 text-brand-red" aria-hidden="true" /> Business hours
                  </h3>
                  <p className="mt-1 text-sm text-muted">Tick “Closed” for days you do not operate. Leave all days closed if you prefer not to publish hours.</p>
                  <div className="mt-3 space-y-2">
                    {profileForm.hours.map((h, i) => (
                      <div key={h.day} className="grid grid-cols-[100px_1fr_1fr_auto] items-center gap-2 sm:grid-cols-[120px_1fr_1fr_90px]">
                        <span className="text-sm font-semibold text-navy-950">{h.day}</span>
                        <input
                          type="time"
                          aria-label={`${h.day} opening time`}
                          disabled={h.closed}
                          className="field-input disabled:bg-surface disabled:text-muted"
                          value={h.open}
                          onChange={(e) => {
                            const next = [...profileForm.hours];
                            next[i] = { ...h, open: e.target.value };
                            setProfileForm({ ...profileForm, hours: next });
                          }}
                        />
                        <input
                          type="time"
                          aria-label={`${h.day} closing time`}
                          disabled={h.closed}
                          className="field-input disabled:bg-surface disabled:text-muted"
                          value={h.close}
                          onChange={(e) => {
                            const next = [...profileForm.hours];
                            next[i] = { ...h, close: e.target.value };
                            setProfileForm({ ...profileForm, hours: next });
                          }}
                        />
                        <label className="flex items-center gap-1.5 text-sm text-muted">
                          <input
                            type="checkbox"
                            className="h-4 w-4 accent-[#031564]"
                            checked={h.closed}
                            onChange={(e) => {
                              const next = [...profileForm.hours];
                              next[i] = { ...h, closed: e.target.checked };
                              setProfileForm({ ...profileForm, hours: next });
                            }}
                          />
                          Closed
                        </label>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3">
                    <AdminField label="Hours note (optional)" hint="Example: Closed on major festivals. Shown next to your hours.">
                      <input className="field-input" maxLength={200} value={profileForm.hours_note} onChange={(e) => setProfileForm({ ...profileForm, hours_note: e.target.value })} />
                    </AdminField>
                  </div>
                </div>

                <button type="submit" className="btn btn-red btn-lg" disabled={busy}>
                  {busy ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <Check className="h-5 w-5" aria-hidden="true" />}
                  Save business information
                </button>
              </form>
            ) : null}

            {/* ============================ SERVICE AREAS ============================ */}
            {tab === 'areas' ? (
              <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
                <form onSubmit={addArea} className="card h-fit space-y-4 p-5 sm:p-6">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy-950">Add a service area</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Only add localities, towns or routes you have confirmed JTS can serve. Published areas appear on
                      the homepage and the Service Areas page.
                    </p>
                  </div>
                  <AdminField label="Area name">
                    <input required className="field-input" value={aForm.name} onChange={(e) => setAForm({ ...aForm, name: e.target.value })} placeholder="e.g. Naka, Ayodhya" />
                  </AdminField>
                  <AdminField label="Type">
                    <select className="field-input" value={aForm.kind} onChange={(e) => setAForm({ ...aForm, kind: e.target.value })}>
                      <option value="locality">Locality in or around Ayodhya</option>
                      <option value="route">Route or outstation trip</option>
                      <option value="base">Base location</option>
                    </select>
                  </AdminField>
                  <AdminField label="Note (optional)">
                    <input className="field-input" value={aForm.note} onChange={(e) => setAForm({ ...aForm, note: e.target.value })} placeholder="Short note shown under the area name" />
                  </AdminField>
                  <label className="flex items-center gap-2 text-sm font-medium text-navy-950">
                    <input type="checkbox" className="h-4 w-4 accent-[#031564]" checked={aForm.is_published} onChange={(e) => setAForm({ ...aForm, is_published: e.target.checked })} />
                    Publish on website
                  </label>
                  <button type="submit" className="btn btn-red w-full" disabled={busy}>
                    <Plus className="h-4 w-4" aria-hidden="true" /> Add service area
                  </button>
                </form>

                <div className="card p-5 sm:p-6">
                  <h2 className="font-display text-2xl font-bold text-navy-950">Service areas ({areas.length})</h2>
                  {areas.length === 0 ? (
                    <p className="mt-4 rounded-2xl border border-dashed border-navy-900/20 bg-surface p-6 text-center text-muted">
                      No service areas added yet.
                    </p>
                  ) : (
                    <ul className="mt-4 space-y-3">
                      {areas.map((a) => (
                        <li key={a.id} className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-line p-4">
                          <div>
                            <p className="font-semibold text-navy-950">
                              {a.name}{' '}
                              <span className="rounded-full bg-navy-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-navy-800">{a.kind}</span>
                            </p>
                            {a.note ? <p className="mt-1 text-sm text-muted">{a.note}</p> : null}
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`rounded-full px-3 py-1 text-xs font-bold ${a.is_published ? 'bg-[#eef8f2] text-wa-dark' : 'bg-navy-50 text-navy-800'}`}>
                              {a.is_published ? 'Published' : 'Hidden'}
                            </span>
                            <button type="button" className="btn btn-outline btn-sm" disabled={busy} onClick={() => void toggleArea(a)}>
                              {a.is_published ? 'Hide' : 'Publish'}
                            </button>
                            <button type="button" className="btn btn-ghost btn-sm text-brand-red-dark" disabled={busy} onClick={() => deleteArea(a.id)}>
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ) : null}

            {/* ============================ GALLERY ============================ */}
            {tab === 'gallery' ? (
              <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
                <form onSubmit={addVehicle} className="card h-fit space-y-4 p-5 sm:p-6">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-navy-950">Add a gallery item</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      Upload a photo of your own vehicle or use an image URL. Recommended: landscape photo, at least
                      1200px wide, under 4 MB.
                    </p>
                  </div>
                  <AdminField label="Vehicle name">
                    <input required className="field-input" value={vForm.name} onChange={(e) => setVForm({ ...vForm, name: e.target.value })} placeholder="e.g. JTS mini truck" />
                  </AdminField>
                  <AdminField label="Description (optional)">
                    <textarea rows={3} className="field-input" value={vForm.description} onChange={(e) => setVForm({ ...vForm, description: e.target.value })} />
                  </AdminField>
                  <AdminField label="Image alt text (for accessibility)">
                    <input className="field-input" value={vForm.alt_text} onChange={(e) => setVForm({ ...vForm, alt_text: e.target.value })} placeholder="Describe what is in the photo" />
                  </AdminField>
                  <div>
                    <span className="field-label">Photo</span>
                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-navy-900/25 bg-surface px-4 py-4 text-sm font-semibold text-navy-950 hover:bg-navy-50">
                      {uploading ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> : <Upload className="h-5 w-5" aria-hidden="true" />}
                      {uploading ? 'Uploading…' : 'Upload image (JPG, PNG, WebP, AVIF)'}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        className="sr-only"
                        onChange={(e) => onFile(e.target.files?.[0])}
                      />
                    </label>
                    <input
                      className="field-input mt-2"
                      value={vForm.image_url}
                      onChange={(e) => setVForm({ ...vForm, image_url: e.target.value })}
                      placeholder="…or paste an image URL (https://…)"
                    />
                    {vForm.image_url ? (
                      <img src={vForm.image_url} alt="Preview of the selected gallery image" className="mt-3 aspect-[4/3] w-full rounded-xl border border-line object-cover" />
                    ) : null}
                  </div>
                  <label className="flex items-center gap-2 text-sm font-medium text-navy-950">
                    <input type="checkbox" className="h-4 w-4 accent-[#031564]" checked={vForm.is_published} onChange={(e) => setVForm({ ...vForm, is_published: e.target.checked })} />
                    Publish on website
                  </label>
                  <button type="submit" className="btn btn-red w-full" disabled={busy || uploading || !vForm.image_url}>
                    <Plus className="h-4 w-4" aria-hidden="true" /> Add to gallery
                  </button>
                </form>

                <div className="card p-5 sm:p-6">
                  <h2 className="font-display text-2xl font-bold text-navy-950">Gallery ({vehicles.length})</h2>
                  {vehicles.length === 0 ? (
                    <p className="mt-4 rounded-2xl border border-dashed border-navy-900/20 bg-surface p-6 text-center text-muted">
                      No gallery items yet.
                    </p>
                  ) : (
                    <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                      {vehicles.map((v) => (
                        <li key={v.id} className="overflow-hidden rounded-2xl border border-line">
                          <img src={v.image_url} alt={v.alt_text || v.name} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                          <div className="p-4">
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-semibold text-navy-950">{v.name}</p>
                              <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${v.is_published ? 'bg-[#eef8f2] text-wa-dark' : 'bg-navy-50 text-navy-800'}`}>
                                {v.is_published ? 'Published' : 'Hidden'}
                              </span>
                            </div>
                            {v.description ? <p className="mt-1 text-sm text-muted">{v.description}</p> : null}
                            <div className="mt-3 flex flex-wrap gap-2">
                              <button type="button" className="btn btn-outline btn-sm" disabled={busy} onClick={() => void toggleVehicle(v)}>
                                {v.is_published ? 'Hide' : 'Publish'}
                              </button>
                              <button type="button" className="btn btn-ghost btn-sm text-brand-red-dark" disabled={busy} onClick={() => deleteVehicle(v.id)}>
                                <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
                              </button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}

function OwnerInner() {
  const { user, session, loading: authLoading } = useAuth();
  const site = useSiteData();
  useSeo('owner', site.profile, site.areas);

  if (authLoading) {
    return (
      <div className="container-x flex min-h-[50vh] items-center justify-center py-16" role="status">
        <span className="flex items-center gap-2 text-muted">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Checking your session…
        </span>
      </div>
    );
  }

  if (!isAuthConfigured || !supabase) {
    return (
      <section className="bg-surface py-14 sm:py-20">
        <div className="container-x">
          <div className="card mx-auto max-w-lg p-6 sm:p-8">
            <h1 className="font-display text-3xl font-bold text-navy-950">Owner dashboard</h1>
            <p className="mt-2 leading-relaxed text-muted">
              Owner sign-in is not configured for this deployment. Add <code>VITE_SUPABASE_URL</code> and{' '}
              <code>VITE_SUPABASE_ANON_KEY</code> to the environment and redeploy to enable it.
            </p>
            <Link to="/" className="btn btn-outline mt-5">
              Back to website
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!user || !session) return <LoginView />;

  return <Dashboard token={session.access_token} email={user.email || 'owner'} />;
}

export default function Owner() {
  return (
    <AuthProvider>
      <OwnerInner />
    </AuthProvider>
  );
}
