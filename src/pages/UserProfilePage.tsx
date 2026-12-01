import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { Avatar } from '../components/Avatar';
import { useApp } from '../context/AppContext';

export function UserProfilePage() {
  const { user, pairings, updateUserProfile, addUserProject } = useApp();

  const [editOpen, setEditOpen] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);
  const [rolesInput, setRolesInput] = useState(user.roles.join(', '));
  const [skillsInput, setSkillsInput] = useState(user.skills.join(', '));

  const [addProjOpen, setAddProjOpen] = useState(false);
  const [projTitle, setProjTitle] = useState('');
  const [projPartner, setProjPartner] = useState('');
  const [projDesc, setProjDesc] = useState('');

  const handleOpenEdit = () => {
    setNameInput(user.name);
    setRolesInput(user.roles.join(', '));
    setSkillsInput(user.skills.join(', '));
    setEditOpen(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: nameInput.trim() || user.name,
      roles: rolesInput
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean),
      skills: skillsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setEditOpen(false);
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim() || !projDesc.trim()) return;
    addUserProject(
      projTitle.trim(),
      projPartner.trim() || user.college,
      projDesc.trim()
    );
    setProjTitle('');
    setProjPartner('');
    setProjDesc('');
    setAddProjOpen(false);
  };

  return (
    <AppShell pageTitle="My Profile" variant="student">
      {/* Profile Header */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-4">
          <Avatar
            src={user.avatarUrl}
            alt={user.name}
            className="w-20 h-20 rounded-full object-cover border border-outline-variant"
          />
          <div>
            <h2 className="text-[22px] leading-[28px] font-semibold text-on-surface">
              {user.name}
            </h2>
            <p className="text-[14px] text-on-surface-variant">{user.degreeLine}</p>
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              {user.roles.map((r, i) => (
                <span
                  key={r}
                  className={`px-2 py-0.5 rounded-sm text-[11px] font-medium ${
                    i === 0
                      ? 'bg-primary-container text-on-primary-container'
                      : 'bg-secondary-container text-on-secondary-container'
                  }`}
                >
                  Role: {r}
                </span>
              ))}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={handleOpenEdit}
          className="px-4 py-2 rounded border border-outline-variant bg-surface-container-lowest hover:bg-surface-container text-[12px] font-medium text-on-surface shrink-0 self-start md:self-auto"
        >
          Edit Profile
        </button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Projects */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] font-semibold text-on-surface">Projects</h3>
              <button
                type="button"
                onClick={() => setAddProjOpen(true)}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-secondary hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Project</span>
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {user.projects.map((proj) => (
                <article
                  key={proj.id}
                  className="p-4 rounded border border-outline-variant bg-surface-container-low"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-[14px] font-semibold text-on-surface">{proj.title}</h4>
                    <span className="text-[11px] font-medium text-secondary shrink-0">
                      {proj.partner}
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant">{proj.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Mentorship History & Contributions */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-4">
            <h3 className="text-[18px] font-semibold text-on-surface">
              Mentorship History &amp; Contributions
            </h3>
            <div className="divide-y divide-outline-variant">
              {pairings.slice(0, 3).map((pair) => (
                <div
                  key={pair.id}
                  className="py-2.5 flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-on-surface">
                      Mentee: {pair.mentorName} ({pair.college})
                    </p>
                    <p className="text-[13px] text-on-surface-variant">
                      {pair.track} • {pair.topic}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-sm text-[11px] font-medium shrink-0 ${
                      pair.status === 'Pending Review'
                        ? 'bg-warning-container text-on-warning-container'
                        : 'bg-success-container text-on-success-container'
                    }`}
                  >
                    {pair.status === 'In Progress' ? 'Active' : pair.status}
                  </span>
                </div>
              ))}
              <div className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[13px] font-semibold text-on-surface">
                    Contributed: Embedded Linux Lab Setup Guide
                  </p>
                  <p className="text-[13px] text-on-surface-variant">
                    Shared with 4 partner colleges
                  </p>
                </div>
                <span className="text-[11px] font-medium text-on-surface-variant tabular-nums">
                  Oct 2026
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Skills, Interests, Achievements */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2">
            <h3 className="text-[18px] font-semibold text-on-surface">Skills</h3>
            <div className="flex flex-wrap gap-1.5">
              {user.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 rounded-sm bg-surface-container text-[11px] font-medium text-on-surface"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2">
            <h3 className="text-[18px] font-semibold text-on-surface">Interests</h3>
            <div className="flex flex-wrap gap-1.5">
              {user.interests.map((interest) => (
                <span
                  key={interest}
                  className="px-2 py-0.5 rounded-sm bg-secondary-container text-[11px] font-medium text-on-secondary-container"
                >
                  {interest}
                </span>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-lowest border border-outline-variant rounded-md p-6 flex flex-col gap-2">
            <h3 className="text-[18px] font-semibold text-on-surface">Achievements</h3>
            {user.achievements.map((ach) => (
              <p key={ach} className="text-[13px] text-on-surface-variant">
                • {ach}
              </p>
            ))}
          </section>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editOpen && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveEdit}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-lg w-full p-8 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-2">
              <h2 className="text-[18px] font-semibold text-on-surface">Edit Profile</h2>
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                aria-label="Close"
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">Full Name</span>
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">
                Active Roles (comma separated)
              </span>
              <input
                type="text"
                value={rolesInput}
                onChange={(e) => setRolesInput(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">
                Skills (comma separated)
              </span>
              <input
                type="text"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditOpen(false)}
                className="px-4 py-2 rounded border border-outline-variant text-[12px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded bg-primary text-on-primary text-[12px] font-medium"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Project Modal */}
      {addProjOpen && (
        <div className="fixed inset-0 z-50 bg-on-primary/60 flex items-center justify-center p-4">
          <form
            onSubmit={handleAddProject}
            className="bg-surface-container-lowest border border-outline-variant rounded-lg max-w-lg w-full p-8 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-2">
              <h2 className="text-[18px] font-semibold text-on-surface">Add Cross-Campus Project</h2>
              <button
                type="button"
                onClick={() => setAddProjOpen(false)}
                aria-label="Close"
                className="p-1 text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">Project Title</span>
              <input
                type="text"
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="e.g. LoRaWAN Campus Air-Quality Mesh"
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">
                Partner Institution / Advisor
              </span>
              <input
                type="text"
                value={projPartner}
                onChange={(e) => setProjPartner(e.target.value)}
                placeholder="e.g. NIT Kurukshetra & BITS Pilani"
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-[12px] font-medium text-on-surface">Summary</span>
              <textarea
                rows={3}
                required
                value={projDesc}
                onChange={(e) => setProjDesc(e.target.value)}
                placeholder="Describe technical implementation and outcomes..."
                className="rounded border border-outline-variant bg-surface-container-lowest px-4 py-2 text-[14px] text-on-surface"
              />
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAddProjOpen(false)}
                className="px-4 py-2 rounded border border-outline-variant text-[12px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded bg-primary text-on-primary text-[12px] font-medium"
              >
                Add Project
              </button>
            </div>
          </form>
        </div>
      )}
    </AppShell>
  );
}
