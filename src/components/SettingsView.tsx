import React, { useState } from 'react';
import { User, Bell, Shield, Sliders, Smartphone, Mail, Building, Globe, Moon, Sun, Save, LogOut } from 'lucide-react';

interface SettingsViewProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function SettingsView({ darkMode, onToggleDarkMode }: SettingsViewProps) {
  // Profile settings state
  const [adminName, setAdminName] = useState('Arun Kumar');
  const [adminEmail, setAdminEmail] = useState('arun.kumar@pathshala.com');
  const [academyName, setAcademyName] = useState('Pathshala Coaching Institute');
  const [displayLang, setDisplayLang] = useState('English');

  // Notification toggles
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [emailSummary, setEmailSummary] = useState(false);
  const [whatsappReceipts, setWhatsappReceipts] = useState(true);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    alert('System profile configuration updated successfully! Changes persisted locally.');
  };

  const handleSettingsSave = () => {
    alert('Notification parameters and settings updated successfully!');
  };

  return (
    <div id="settings-view-container" className="max-w-4xl mx-auto w-full space-y-6 text-art-text">
      
      {/* 2-Column Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 select-none">
        
        {/* Left Navigation Menu (Cards) */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-art-card rounded-xl border border-art-border p-4 shadow-lg text-white">
            <h3 className="text-xs font-bold text-white/40 uppercase tracking-wider font-mono mb-3">Settings Directory</h3>
            <div className="space-y-1">
              <button className="w-full text-left px-3 py-2 text-xs font-bold font-mono uppercase tracking-wider rounded-lg bg-white/5 border border-white/10 text-art-accent flex items-center gap-2 transition-all">
                <User className="w-4 h-4" />
                <span>Admin Profile</span>
              </button>
              <button className="w-full text-left px-3 py-2 text-xs font-bold font-mono uppercase tracking-wider text-white/40 hover:text-white rounded-lg hover:bg-white/2 flex items-center gap-2 transition-all">
                <Bell className="w-4 h-4" />
                <span>Notifications</span>
              </button>
              <button className="w-full text-left px-3 py-2 text-xs font-bold font-mono uppercase tracking-wider text-white/40 hover:text-white rounded-lg hover:bg-white/2 flex items-center gap-2 transition-all">
                <Shield className="w-4 h-4" />
                <span>Roles & Security</span>
              </button>
            </div>
          </div>

          {/* Quick System Card */}
          <div className="bg-white/2 border border-art-border rounded-xl p-5 text-white shadow-lg relative overflow-hidden">
            <h4 className="font-bold text-sm tracking-tight font-mono uppercase text-art-accent">System Status</h4>
            <p className="text-xs text-white/40 mt-1 font-mono">Version: 2.4.0 (Enterprise Client)</p>
            <div className="flex items-center gap-2 mt-4">
              <span className="w-2.5 h-2.5 rounded-full bg-art-accent animate-pulse" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-white/60 font-mono">Database Connected</span>
            </div>
          </div>
        </div>

        {/* Right Details Panel (Forms) */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Section 1: Administrator Profile */}
          <section className="bg-art-card rounded-xl border border-art-border p-5 shadow-lg text-white">
            <h3 className="font-bold text-white font-mono uppercase tracking-wide text-sm mb-4 border-b border-art-border pb-3 flex items-center gap-2">
              <User className="w-5 h-5 text-art-accent" />
              <span>Administrator Profile</span>
            </h3>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono" htmlFor="adminName">
                    Super Admin Name
                  </label>
                  <input
                    id="adminName"
                    type="text"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    className="h-9 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none w-full text-white bg-white/2 placeholder-white/20 font-mono"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono" htmlFor="adminEmail">
                    Primary Email
                  </label>
                  <input
                    id="adminEmail"
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="h-9 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none w-full text-white bg-white/2 placeholder-white/20 font-mono"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-white/40 uppercase tracking-wider font-mono" htmlFor="academyName">
                  Academy / Institution Name
                </label>
                <input
                  id="academyName"
                  type="text"
                  value={academyName}
                  onChange={(e) => setAcademyName(e.target.value)}
                  className="h-9 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none w-full text-white bg-white/2 placeholder-white/20 font-mono"
                />
              </div>

              <div className="flex justify-end pt-3">
                <button
                  type="submit"
                  className="h-9 px-4 rounded-lg bg-art-accent hover:bg-art-accent-hover text-xs font-bold font-mono uppercase tracking-wider text-black transition-colors cursor-pointer flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-3.5 h-3.5 text-black" />
                  <span>Update Profile</span>
                </button>
              </div>
            </form>
          </section>

          {/* Section 2: Preferences & Dark Mode */}
          <section className="bg-art-card rounded-xl border border-art-border p-5 shadow-lg text-white">
            <h3 className="font-bold text-white font-mono uppercase tracking-wide text-sm mb-4 border-b border-art-border pb-3 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-art-accent" />
              <span>Appearance & Display</span>
            </h3>

            <div className="flex items-center justify-between py-2 border-b border-white/5">
              <div>
                <h4 className="font-bold text-sm text-white font-mono">Application Dark Theme</h4>
                <p className="text-xs text-white/40 italic">Toggle between light slate and eye-safe cosmic themes.</p>
              </div>
              
              <button
                onClick={onToggleDarkMode}
                className={`w-12 h-6 rounded-full p-1 transition-all flex items-center ${
                  darkMode ? 'bg-art-accent justify-end' : 'bg-white/10 justify-start'
                }`}
                aria-label="Toggle Dark Mode Theme"
              >
                <div className={`w-4 h-4 rounded-full shadow-md bg-white flex items-center justify-center`}>
                  {darkMode ? <Moon className="w-2.5 h-2.5 text-black" /> : <Sun className="w-2.5 h-2.5 text-amber-500" />}
                </div>
              </button>
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <h4 className="font-bold text-sm text-white font-mono">Display Language</h4>
                <p className="text-xs text-white/40 italic">Select language for SMS summaries and invoices.</p>
              </div>
              <select
                value={displayLang}
                onChange={(e) => setDisplayLang(e.target.value)}
                className="h-8 px-2 pr-7 rounded-lg bg-white/2 border border-white/10 text-xs text-white outline-none cursor-pointer font-mono"
              >
                <option value="English" className="bg-art-card text-white">English (EN)</option>
                <option value="Hindi" className="bg-art-card text-white">Hindi (HI)</option>
                <option value="Marathi" className="bg-art-card text-white">Marathi (MR)</option>
                <option value="Gujarati" className="bg-art-card text-white">Gujarati (GU)</option>
              </select>
            </div>
          </section>

          {/* Section 3: Notification Alerts */}
          <section className="bg-art-card rounded-xl border border-art-border p-5 shadow-lg text-white">
            <h3 className="font-bold text-white font-mono uppercase tracking-wide text-sm mb-4 border-b border-art-border pb-3 flex items-center gap-2">
              <Bell className="w-5 h-5 text-art-accent" />
              <span>Communication & Notice Parameters</span>
            </h3>

            <div className="space-y-4">
              {/* Alert 1 */}
              <div className="flex items-start justify-between py-1.5">
                <div className="space-y-0.5">
                  <h4 className="font-bold text-sm text-white font-mono">Automated Fee SMS Alerts</h4>
                  <p className="text-xs text-white/40 italic">Send reminder notifications 3 days before monthly due date.</p>
                </div>
                <input
                  type="checkbox"
                  checked={smsAlerts}
                  onChange={(e) => setSmsAlerts(e.target.checked)}
                  className="w-4 h-4 text-art-accent bg-white/2 border-white/10 rounded focus:ring-art-accent shrink-0 cursor-pointer mt-1"
                />
              </div>

              {/* Alert 2 */}
              <div className="flex items-start justify-between py-1.5 border-t border-white/5 pt-3">
                <div className="space-y-0.5">
                  <h4 className="font-bold text-sm text-white font-mono">Email Daily Summary Reports</h4>
                  <p className="text-xs text-white/40 italic">Compile cash ledger collections and dispatch nightly email.</p>
                </div>
                <input
                  type="checkbox"
                  checked={emailSummary}
                  onChange={(e) => setEmailSummary(e.target.checked)}
                  className="w-4 h-4 text-art-accent bg-white/2 border-white/10 rounded focus:ring-art-accent shrink-0 cursor-pointer mt-1"
                />
              </div>

              {/* Alert 3 */}
              <div className="flex items-start justify-between py-1.5 border-t border-white/5 pt-3">
                <div className="space-y-0.5">
                  <h4 className="font-bold text-sm text-white font-mono">WhatsApp Fee PDF Receipts</h4>
                  <p className="text-xs text-white/40 italic">Trigger automatic WhatsApp API message with downloadable PDF link upon marking paid.</p>
                </div>
                <input
                  type="checkbox"
                  checked={whatsappReceipts}
                  onChange={(e) => setWhatsappReceipts(e.target.checked)}
                  className="w-4 h-4 text-art-accent bg-white/2 border-white/10 rounded focus:ring-art-accent shrink-0 cursor-pointer mt-1"
                />
              </div>

              {/* Actions */}
              <div className="flex justify-end pt-3 border-t border-art-border">
                <button
                  type="button"
                  onClick={handleSettingsSave}
                  className="h-9 px-4 rounded-lg bg-art-accent hover:bg-art-accent-hover text-xs font-bold font-mono uppercase tracking-wider text-black transition-colors cursor-pointer flex items-center gap-1.5 shadow-md"
                >
                  <Save className="w-3.5 h-3.5 text-black" />
                  <span>Save Notification Settings</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
