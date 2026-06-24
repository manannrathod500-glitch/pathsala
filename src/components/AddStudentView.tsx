import React, { useState } from 'react';
import { ChevronDown, Calendar, AlertCircle } from 'lucide-react';
import { Student, Batch } from '../types';

interface AddStudentViewProps {
  batches: Batch[];
  setCurrentView: (view: string) => void;
  onAddStudent: (student: Omit<Student, 'id' | 'rollNo' | 'feeStatus'>) => void;
}

export default function AddStudentView({ batches, setCurrentView, onAddStudent }: AddStudentViewProps) {
  // Form State
  const [name, setName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [batchId, setBatchId] = useState('');
  const [joiningDate, setJoiningDate] = useState(new Date().toISOString().split('T')[0]);
  const [monthlyFee, setMonthlyFee] = useState('2500');
  const [feeDueDay, setFeeDueDay] = useState('5');
  
  // Validation State
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!name.trim()) return setError('Full Name is required.');
    if (!parentName.trim()) return setError('Parent Name is required.');
    if (!phone.trim()) return setError('Phone Number is required.');
    if (!batchId) return setError('Please select a Class Batch.');
    if (!joiningDate) return setError('Please specify a Joining Date.');
    if (isNaN(Number(monthlyFee)) || Number(monthlyFee) <= 0) return setError('Please specify a valid Monthly Fee.');
    
    const day = Number(feeDueDay);
    if (isNaN(day) || day < 1 || day > 31) return setError('Fee Due Day must be a number between 1 and 31.');

    // Save and redirect
    onAddStudent({
      name: name.trim(),
      parentName: parentName.trim(),
      phone: phone.trim(),
      email: email.trim() || `${name.trim().toLowerCase().replace(/\s+/g, '.')}@example.com`,
      batchId,
      monthlyFee: Number(monthlyFee),
      feeDueDay: day,
      joiningDate,
      nextDueDate: (() => {
        // Calculate next due date automatically (e.g. next month, matching the selected due day)
        const date = new Date(joiningDate);
        date.setMonth(date.getMonth() + 1);
        date.setDate(day);
        
        // Format date beautifully as e.g. "15 Nov 2023"
        return date.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        });
      })()
    });

    setCurrentView('students');
  };

  return (
    <div id="add-student-container" className="max-w-2xl mx-auto w-full text-art-text">
      {/* Form Card */}
      <div className="bg-art-card rounded-xl shadow-lg border border-art-border overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-art-border bg-white/2">
          <h2 className="font-bold text-lg text-white font-mono uppercase tracking-tight">Student Details</h2>
          <p className="text-xs text-white/40 mt-1 italic font-light">Enter the new student's information below to register them in the system.</p>
        </div>

        {/* Validation Error Alert */}
        {error && (
          <div className="p-4 mx-6 mt-6 bg-red-950/40 border border-red-900/30 text-red-400 rounded-lg text-xs flex items-center gap-2 font-mono uppercase">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 select-none">
          {/* Grid Row 1: Name and Parent Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider" htmlFor="fullName">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="h-10 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none transition-all w-full text-white bg-white/2 placeholder-white/20 font-mono"
              />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider" htmlFor="parentName">
                Parent Name
              </label>
              <input
                id="parentName"
                type="text"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="e.g. Rajesh Kumar"
                className="h-10 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none transition-all w-full text-white bg-white/2 placeholder-white/20 font-mono"
              />
            </div>
          </div>

          {/* Grid Row 2: Phone and Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider" htmlFor="phone">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="h-10 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none transition-all w-full text-white bg-white/2 placeholder-white/20 font-mono"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider" htmlFor="email">
                Email Address <span className="text-white/20 font-normal font-sans lowercase italic">(optional)</span>
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. student@example.com"
                className="h-10 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none transition-all w-full text-white bg-white/2 placeholder-white/20 font-mono"
              />
            </div>
          </div>

          {/* Grid Row 3: Batch Selection and Joining Date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 relative">
              <label className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider" htmlFor="batch">
                Batch Class
              </label>
              <div className="relative">
                <select
                  id="batch"
                  value={batchId}
                  onChange={(e) => setBatchId(e.target.value)}
                  className="h-10 px-3 pr-10 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none transition-all w-full text-white bg-white/2 appearance-none cursor-pointer font-mono"
                >
                  <option value="" disabled className="bg-art-card text-white">Select a batch</option>
                  {batches.map(b => (
                    <option key={b.id} value={b.id} className="bg-art-card text-white">{b.name} ({b.timing})</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white/40">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider" htmlFor="joinDate">
                Joining Date
              </label>
              <input
                id="joinDate"
                type="date"
                value={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
                className="h-10 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none transition-all w-full text-white bg-white/2 cursor-pointer font-mono"
              />
            </div>
          </div>

          {/* Grid Row 4: Monthly Fee and Due Day */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider" htmlFor="feeAmount">
                Monthly Fee Amount (₹)
              </label>
              <input
                id="feeAmount"
                type="number"
                value={monthlyFee}
                onChange={(e) => setMonthlyFee(e.target.value)}
                placeholder="2500"
                className="h-10 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none transition-all w-full text-white bg-white/2 placeholder-white/20 font-mono"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-white/40 uppercase font-mono tracking-wider" htmlFor="feeDay">
                Fee Due Day <span className="text-white/20 font-normal font-sans lowercase italic">(day of month)</span>
              </label>
              <input
                id="feeDay"
                type="number"
                min="1"
                max="31"
                value={feeDueDay}
                onChange={(e) => setFeeDueDay(e.target.value)}
                placeholder="5"
                className="h-10 px-3 rounded-lg border border-white/10 text-sm focus:ring-1 focus:ring-art-accent focus:border-art-accent outline-none transition-all w-full text-white bg-white/2 placeholder-white/20 font-mono"
              />
            </div>
          </div>

          {/* Form Action Controls */}
          <div className="flex justify-end gap-3 pt-6 border-t border-art-border mt-6">
            <button 
              id="form-cancel-btn"
              onClick={() => setCurrentView('students')}
              className="h-10 px-6 rounded-lg border border-white/10 font-bold uppercase tracking-wider text-xs font-mono text-white/70 hover:text-white hover:bg-white/5 transition-all focus:outline-none cursor-pointer bg-white/2"
              type="button"
            >
              Cancel
            </button>
            <button 
              id="form-submit-btn"
              className="h-10 px-6 rounded-lg bg-art-accent hover:bg-art-accent-hover font-bold uppercase tracking-wider text-xs font-mono text-black transition-all shadow-md cursor-pointer"
              type="submit"
            >
              Save Student
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
