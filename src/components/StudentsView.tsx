import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  Edit, 
  MessageSquare, 
  MoreVertical, 
  ChevronRight, 
  TrendingUp, 
  SlidersHorizontal,
  ChevronLeft,
  Phone,
  Mail,
  BookOpen
} from 'lucide-react';
import { Student, Batch } from '../types';

interface StudentsViewProps {
  students: Student[];
  batches: Batch[];
  setCurrentView: (view: string) => void;
  setSelectedStudentId: (id: string | null) => void;
  onDeleteStudent: (id: string) => void;
}

export default function StudentsView({
  students,
  batches,
  setCurrentView,
  setSelectedStudentId,
  onDeleteStudent
}: StudentsViewProps) {
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter students
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.phone.includes(searchTerm) || 
                          student.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBatch = selectedBatch === '' || student.batchId === selectedBatch;
    const matchesStatus = selectedStatus === '' || student.feeStatus.toLowerCase() === selectedStatus.toLowerCase();
    
    return matchesSearch && matchesBatch && matchesStatus;
  });

  // Sort students
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortOrder === 'asc') {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });

  // Paginated students
  const totalPages = Math.ceil(sortedStudents.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStudents = sortedStudents.slice(startIndex, startIndex + itemsPerPage);

  const handleStudentClick = (studentId: string) => {
    setSelectedStudentId(studentId);
    setCurrentView('student_details');
  };

  const handleAddStudentClick = () => {
    setCurrentView('add_student');
  };

  return (
    <div id="students-view-container" className="space-y-6 text-art-text">
      {/* View Title & Add Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-bold text-2xl text-white font-mono uppercase tracking-tight">Students</h2>
          <p className="text-sm text-white/40 mt-1 italic font-light">Manage enrollments, fees, and student details.</p>
        </div>
        <button 
          onClick={handleAddStudentClick}
          className="bg-art-accent hover:bg-art-accent-hover text-black text-xs font-bold font-mono uppercase tracking-wider py-2.5 px-4 rounded-lg flex items-center gap-2 transition-all shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4 text-black" />
          <span>Add Student</span>
        </button>
      </div>

      {/* Bento Controls & Summary Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Filters Panel */}
        <div className="lg:col-span-2 bg-art-card rounded-xl border border-art-border p-4 flex flex-col md:flex-row gap-3 items-center">
          {/* Search Box */}
          <div className="relative w-full">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, phone or roll..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full h-10 pl-9 pr-4 rounded-lg bg-white/2 border border-art-border text-sm text-white placeholder-white/30 focus:border-art-accent focus:ring-1 focus:ring-art-accent outline-none transition-all"
            />
          </div>

          {/* Filters Row */}
          <div className="flex gap-2 w-full md:w-auto">
            {/* Batch Filter */}
            <select
              value={selectedBatch}
              onChange={(e) => { setSelectedBatch(e.target.value); setCurrentPage(1); }}
              className="flex-1 md:flex-none h-10 px-3 pr-8 rounded-lg bg-white/2 border border-art-border text-xs text-white/80 focus:border-art-accent focus:ring-1 focus:ring-art-accent outline-none cursor-pointer font-mono uppercase tracking-wide"
            >
              <option value="" className="bg-art-card text-white">All Batches</option>
              {batches.map(b => (
                <option key={b.id} value={b.id} className="bg-art-card text-white">{b.name}</option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
              className="flex-1 md:flex-none h-10 px-3 pr-8 rounded-lg bg-white/2 border border-art-border text-xs text-white/80 focus:border-art-accent focus:ring-1 focus:ring-art-accent outline-none cursor-pointer font-mono uppercase tracking-wide"
            >
              <option value="" className="bg-art-card text-white">All Statuses</option>
              <option value="Paid" className="bg-art-card text-white">Paid</option>
              <option value="Due" className="bg-art-card text-white">Due</option>
              <option value="Overdue" className="bg-art-card text-white">Overdue</option>
            </select>

            {/* Sort Toggle */}
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="h-10 px-3 rounded-lg bg-white/5 border border-art-border hover:border-art-accent/40 text-white/80 transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer font-mono uppercase tracking-wider shrink-0"
              title="Toggle Sort A-Z / Z-A"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-art-accent" />
              <span className="hidden sm:inline">{sortOrder === 'asc' ? 'A-Z' : 'Z-A'}</span>
            </button>
          </div>
        </div>

        {/* Quick Stat */}
        <div className="bg-art-card rounded-xl border border-art-border p-4 flex items-center justify-between shadow-lg text-white">
          <div>
            <p className="text-[10px] font-semibold text-white/40 uppercase font-mono tracking-wider">Total Enrolled</p>
            <p className="text-3xl font-bold font-mono text-white mt-0.5">{students.length}</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-art-accent">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Listing View (Table on Desktop, Cards on Mobile) */}
      <section id="students-listing" className="bg-art-card border border-art-border rounded-xl shadow-lg overflow-hidden text-white">
        
        {/* Desktop Data Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-art-border bg-white/2">
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Student Name</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Batch</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Phone</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Fee Status</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider">Next Due Date</th>
                <th className="py-4 px-6 text-xs font-semibold text-white/40 uppercase font-mono tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-art-border">
              {paginatedStudents.map((student) => {
                const batch = batches.find(b => b.id === student.batchId);
                return (
                  <tr 
                    key={student.id} 
                    className="hover:bg-white/2 transition-colors group cursor-pointer"
                    onClick={() => handleStudentClick(student.id)}
                  >
                    {/* Name */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/5 text-art-accent flex items-center justify-center font-bold text-xs shrink-0 border border-white/10">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-white text-sm group-hover:text-art-accent transition-colors">
                            {student.name}
                          </p>
                          <p className="text-[10px] text-white/40 font-mono">Roll: {student.rollNo}</p>
                        </div>
                      </div>
                    </td>

                    {/* Batch */}
                    <td className="py-4 px-6 text-sm text-white/70 font-mono">
                      {batch ? batch.name : 'Unassigned'}
                    </td>

                    {/* Phone */}
                    <td className="py-4 px-6 text-sm text-white/60 font-mono">
                      {student.phone}
                    </td>

                    {/* Fee Status Badge */}
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold font-mono uppercase tracking-wider ${
                        student.feeStatus === 'Paid' 
                          ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-900/40' 
                          : student.feeStatus === 'Due'
                          ? 'bg-amber-950/50 text-amber-400 border border-amber-900/40'
                          : 'bg-red-950/50 text-red-400 border border-red-900/40'
                      }`}>
                        {student.feeStatus}
                      </span>
                    </td>

                    {/* Next Due Date */}
                    <td className="py-4 px-6 text-sm text-white/60 font-mono">
                      {student.nextDueDate || 'N/A'}
                    </td>

                    {/* Action Panel */}
                    <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex justify-end gap-2 md:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleStudentClick(student.id)}
                          className="p-1 text-white/40 hover:text-art-accent transition-colors cursor-pointer"
                          title="View Profile Details"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to remove ${student.name}?`)) {
                              onDeleteStudent(student.id);
                            }
                          }}
                          className="p-1 text-white/40 hover:text-red-500 transition-colors cursor-pointer"
                          title="Remove Student"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {paginatedStudents.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-white/30 font-mono">
                    No student records matching your current filter filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile Interactive Cards List */}
        <div className="md:hidden block p-4 space-y-4">
          {paginatedStudents.map((student) => {
            const batch = batches.find(b => b.id === student.batchId);
            return (
              <div 
                key={student.id}
                onClick={() => handleStudentClick(student.id)}
                className="bg-art-card rounded-xl border border-art-border p-4 shadow-lg active:bg-white/5 transition-all flex flex-col justify-between min-h-[150px] relative overflow-hidden text-white"
              >
                {/* Visual Status Indicator in corner */}
                <div className={`absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl rounded-tr-xl pointer-events-none ${
                  student.feeStatus === 'Paid' 
                    ? 'from-emerald-500/10' 
                    : student.feeStatus === 'Due'
                    ? 'from-amber-500/10'
                    : 'from-red-500/10'
                }`} />

                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-base text-white leading-snug">{student.name}</h3>
                      <p className="text-xs text-white/40 font-semibold flex items-center gap-1 mt-0.5">
                        <BookOpen className="w-3.5 h-3.5 text-white/20" />
                        <span className="font-mono text-[11px] uppercase tracking-wider">{batch ? batch.name : 'Unassigned'}</span>
                      </p>
                    </div>
                    
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold font-mono uppercase tracking-wider shrink-0 ${
                      student.feeStatus === 'Paid' 
                        ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-900/40' 
                        : student.feeStatus === 'Due'
                        ? 'bg-amber-950/50 text-amber-400 border border-amber-900/40'
                        : 'bg-red-950/50 text-red-400 border border-red-900/40'
                    }`}>
                      {student.feeStatus}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-white/60 flex items-center gap-1.5 font-mono">
                      <Phone className="w-3.5 h-3.5 text-white/20 shrink-0" />
                      <span>{student.phone}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-art-border flex justify-between items-center">
                  <p className="text-xs text-white/40 font-mono">
                    Next Due: <span className={`font-semibold ${
                      student.feeStatus === 'Overdue' 
                        ? 'text-red-400 font-bold' 
                        : student.feeStatus === 'Due'
                        ? 'text-amber-400 font-bold'
                        : 'text-white font-semibold'
                    }`}>{student.nextDueDate || 'N/A'}</span>
                  </p>
                  <ChevronRight className="w-4 h-4 text-white/30" />
                </div>
              </div>
            );
          })}
          {paginatedStudents.length === 0 && (
            <p className="py-12 text-center text-sm text-white/30 font-mono">
              No student records matching your current filters.
            </p>
          )}
        </div>

        {/* Pagination Footer */}
        {sortedStudents.length > 0 && (
          <div className="p-4 border-t border-art-border bg-white/2 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-white/40 font-mono select-none">
            <span>
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, sortedStudents.length)} of {sortedStudents.length} entries
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 border border-art-border rounded-md hover:border-art-accent hover:text-white disabled:opacity-35 transition-colors flex items-center gap-1 cursor-pointer bg-white/5"
              >
                <ChevronLeft className="w-4 h-4 text-white/40" />
                <span>Prev</span>
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold font-mono ${
                    currentPage === p 
                      ? 'bg-art-accent text-black font-bold' 
                      : 'border border-art-border text-white/60 hover:border-art-accent hover:text-white bg-white/5'
                  }`}
                >
                  {p}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 border border-art-border rounded-md hover:border-art-accent hover:text-white disabled:opacity-35 transition-colors flex items-center gap-1 cursor-pointer bg-white/5"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4 text-white/40" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
