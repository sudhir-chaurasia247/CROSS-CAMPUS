import { useState } from 'react';
import { Search } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { ResourceDetailModal } from '../components/ResourceDetailModal';
import { useApp } from '../context/AppContext';
import { SharedResource } from '../types';

export function ResourceMarketplacePage() {
  const { resources, resourceRequests } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [collegeFilter, setCollegeFilter] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState('');
  const [selectedResource, setSelectedResource] = useState<SharedResource | null>(null);

  const filteredResources = resources.filter((res) => {
    const q = searchQuery.trim().toLowerCase();
    const okQ =
      !q ||
      `${res.title} ${res.college} ${res.category} ${res.description}`.toLowerCase().includes(q);
    const okCat = !categoryFilter || res.category === categoryFilter;
    const okCol = !collegeFilter || res.college === collegeFilter;
    const okAvail = !availabilityFilter || res.availability === availabilityFilter;
    return okQ && okCat && okCol && okAvail;
  });

  return (
    <AppShell pageTitle="Resource Marketplace" variant="student">
      {/* Filters */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
        <div className="relative lg:col-span-2 flex items-center">
          <Search className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search labs, software, workshops..."
            className="w-full rounded border border-outline-variant bg-surface-container-low pl-10 pr-4 py-2 text-[14px] text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:border-secondary focus:outline-none"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
        >
          <option value="">All Categories</option>
          <option value="Laboratories">Laboratories</option>
          <option value="Software Licenses">Software Licenses</option>
          <option value="Workshops">Workshops</option>
          <option value="Guest Lectures">Guest Lectures</option>
          <option value="Equipment">Equipment</option>
          <option value="Learning Materials">Learning Materials</option>
        </select>
        <select
          value={collegeFilter}
          onChange={(e) => setCollegeFilter(e.target.value)}
          className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
        >
          <option value="">All Colleges</option>
          <option value="NIT Kurukshetra">NIT Kurukshetra</option>
          <option value="IIT Delhi">IIT Delhi</option>
          <option value="BITS Pilani">BITS Pilani</option>
          <option value="IIIT Hyderabad">IIIT Hyderabad</option>
        </select>
        <select
          value={availabilityFilter}
          onChange={(e) => setAvailabilityFilter(e.target.value)}
          className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface focus:border-secondary focus:outline-none"
        >
          <option value="">Any Availability</option>
          <option value="Available Now">Available Now</option>
          <option value="By Appointment">By Appointment</option>
        </select>
      </section>

      {/* Resource Cards Grid */}
      {filteredResources.length === 0 ? (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-8 text-center">
          <p className="text-[14px] text-on-surface-variant mb-3">
            No shared resources match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCategoryFilter('');
              setCollegeFilter('');
              setAvailabilityFilter('');
            }}
            className="px-4 py-2 rounded border border-outline-variant hover:bg-surface-container text-[12px] font-medium"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredResources.map((res) => (
            <article
              key={res.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col justify-between gap-4 h-full"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-medium text-secondary">{res.category}</span>
                  <span
                    className={`px-2 py-0.5 rounded-sm text-[11px] font-medium ${
                      res.tier === 'Paid'
                        ? 'bg-primary-container text-on-primary-container'
                        : 'bg-success-container text-on-success-container'
                    }`}
                  >
                    {res.tier}
                  </span>
                </div>
                <h2 className="text-[16px] font-semibold text-on-surface">{res.title}</h2>
                <p className="text-[13px] text-on-surface-variant">{res.college}</p>
                <p className="text-[14px] text-on-surface-variant">{res.description}</p>
              </div>
              <footer className="pt-4 border-t border-outline-variant flex items-center justify-between gap-2">
                <span
                  className={`text-[12px] font-medium ${
                    res.availability === 'Available Now'
                      ? 'text-success'
                      : 'text-on-surface-variant'
                  }`}
                >
                  {res.availability}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedResource(res)}
                  className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-secondary text-[12px] font-medium transition-colors"
                >
                  View Details
                </button>
              </footer>
            </article>
          ))}
        </section>
      )}

      {/* Recent Submitted Resource Requests */}
      {resourceRequests.length > 0 && (
        <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-3">
          <h2 className="text-[16px] font-semibold text-on-surface">
            Active &amp; Recent Access Requests
          </h2>
          <div className="divide-y divide-outline-variant">
            {resourceRequests.slice(0, 4).map((req) => (
              <div
                key={req.id}
                className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="text-[13px] font-semibold text-on-surface">
                    {req.resourceTitle}{' '}
                    <span className="font-normal text-on-surface-variant">
                      • {req.providerCollege}
                    </span>
                  </p>
                  <p className="text-[12px] text-on-surface-variant">
                    {req.duration} • {req.purpose}
                  </p>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-sm text-[11px] font-medium self-start sm:self-center shrink-0 ${
                    req.status === 'Approved'
                      ? 'bg-success-container text-on-success-container'
                      : req.status === 'Declined'
                        ? 'bg-error-container text-on-error-container'
                        : 'bg-warning-container text-on-warning-container'
                  }`}
                >
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      <ResourceDetailModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
      />
    </AppShell>
  );
}
