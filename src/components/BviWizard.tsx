'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Calendar, 
  FileText, 
  User, 
  Mail, 
  Phone, 
  Globe, 
  Building2, 
  Briefcase, 
  HelpCircle,
  Clock,
  Compass,
  Check,
  Download,
  Share2,
  CalendarCheck,
  ChevronRight,
  Info,
  X
} from 'lucide-react';
import { WIZARD_STEPS, generateCustomChecklist, ChecklistTask } from '@/data/steps';

export default function BviWizard() {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'wizard' | 'dashboard'>('welcome');
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  
  // Lead info
  const [leadInfo, setLeadInfo] = useState({
    name: '',
    email: '',
    phone: '',
    country: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Checklist tasks state
  const [checklistTasks, setChecklistTasks] = useState<ChecklistTask[]>([]);
  const [activeTaskDetail, setActiveTaskDetail] = useState<string | null>(null);

  // Booking Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const currentStep = WIZARD_STEPS[currentStepIdx];

  const handleStart = () => {
    setCurrentScreen('wizard');
    setCurrentStepIdx(0);
  };

  const handleSelectOption = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentStep.id]: value
    }));

    // Auto-advance to next step for single select questions
    if (currentStep.type === 'select') {
      setTimeout(() => {
        handleNext();
      }, 300);
    }
  };

  const handleToggleMultiOption = (value: string) => {
    const currentValues = (answers[currentStep.id] as string[]) || [];
    let newValues: string[];
    if (currentValues.includes(value)) {
      newValues = currentValues.filter(v => v !== value);
    } else {
      newValues = [...currentValues, value];
    }
    setAnswers(prev => ({
      ...prev,
      [currentStep.id]: newValues
    }));
  };

  const handleNext = () => {
    if (currentStepIdx < WIZARD_STEPS.length - 1) {
      setCurrentStepIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIdx > 0) {
      setCurrentStepIdx(prev => prev - 1);
    } else {
      setCurrentScreen('welcome');
    }
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setLeadInfo(prev => ({
      ...prev,
      [name]: value
    }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!leadInfo.name.trim()) errors.name = 'Full name is required';
    if (!leadInfo.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(leadInfo.email)) {
      errors.email = 'Invalid email address';
    }
    if (!leadInfo.phone.trim()) errors.phone = 'Phone number is required';
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Generate tasks custom to their selections
      const tasks = generateCustomChecklist(answers);
      setChecklistTasks(tasks);
      setActiveTaskDetail(tasks[0].id);
      setCurrentScreen('dashboard');
    }
  };

  const toggleTaskStatus = (taskId: string) => {
    setChecklistTasks(prev => 
      prev.map(task => 
        task.id === taskId 
          ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed' } 
          : task
      )
    );
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bookingDate && bookingTime) {
      setBookingSuccess(true);
      setTimeout(() => {
        setIsBookingOpen(false);
        setBookingSuccess(false);
        setBookingDate('');
        setBookingTime('');
      }, 2000);
    }
  };

  const completedCount = checklistTasks.filter(t => t.status === 'completed').length;
  const progressPercent = checklistTasks.length > 0 
    ? Math.round((completedCount / checklistTasks.length) * 100) 
    : 0;

  // Render Screens
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-amber-100">
      {/* Header */}
      <header className="w-full bg-white border-b border-slate-200 py-4 px-6 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 flex items-center justify-center text-white font-bold shadow-md shadow-amber-500/20">
              BS
            </div>
            <div>
              <span className="font-semibold text-lg tracking-tight text-slate-900 block leading-tight">
                Business Setup
              </span>
              <span className="text-xs text-amber-600 font-semibold tracking-wider uppercase block">
                Worldwide
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="text-slate-500 hidden sm:inline">Need assistance?</span>
            <a 
              href="https://www.businesssetup.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition font-semibold text-xs uppercase tracking-wider shadow-sm"
            >
              Visit BSW
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-4 sm:p-6 md:p-12">
        <AnimatePresence mode="wait">
          
          {/* SCREEN 1: WELCOME SCREEN */}
          {currentScreen === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl bg-white rounded-2xl shadow-xl shadow-slate-100 border border-slate-100 p-8 sm:p-12 text-center"
            >
              <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 mb-6">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-4">
                BVI Offshore Company Formation Checklist
              </h1>
              <p className="text-slate-600 text-lg mb-8 max-w-lg mx-auto">
                Understand the exact steps, requirements, and timeline to register your BVI company.
              </p>

              <button
                onClick={handleStart}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-amber-500 hover:bg-amber-600 text-white text-lg font-semibold px-8 py-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] group cursor-pointer"
              >
                Start Free Checklist
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="mt-6 text-slate-400 text-sm">
                Takes only 2 minutes. No sign-up needed.
              </div>

              <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-center gap-2 text-slate-500 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Designed by corporate service experts
              </div>
            </motion.div>
          )}

          {/* SCREEN 2-9: QUESTION & FORM WIZARD */}
          {currentScreen === 'wizard' && (
            <motion.div
              key="wizard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl bg-white rounded-2xl shadow-xl shadow-slate-100 border border-slate-100 overflow-hidden"
            >
              {/* Progress Bar */}
              <div className="w-full bg-slate-100 h-1.5">
                <div 
                  className="bg-amber-500 h-1.5 transition-all duration-300"
                  style={{ width: `${((currentStepIdx + 1) / WIZARD_STEPS.length) * 100}%` }}
                />
              </div>

              <div className="p-6 sm:p-10">
                {/* Step Header */}
                <div className="flex justify-between items-center mb-8">
                  <button 
                    onClick={handlePrev}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm font-medium transition cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <div className="flex items-center gap-3">
                    <span className="bg-amber-50 text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Step {currentStep.id} of {WIZARD_STEPS.length}
                    </span>
                    <span className="text-slate-400 text-xs hidden sm:inline">
                      Personalizing your checklist
                    </span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 tracking-tight">
                  {currentStep.question}
                </h2>
                {currentStep.subtitle && (
                  <p className="text-slate-500 text-sm mb-6">{currentStep.subtitle}</p>
                )}

                {/* Content based on Step Type */}
                <div className="space-y-4 my-8">
                  
                  {/* Select Step */}
                  {currentStep.type === 'select' && currentStep.options?.map((opt) => {
                    const isSelected = answers[currentStep.id] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() => handleSelectOption(opt.value)}
                        className={`w-full flex items-center justify-between p-5 rounded-xl border text-left transition-all cursor-pointer group ${
                          isSelected 
                            ? 'border-amber-500 bg-amber-50/40 ring-1 ring-amber-500' 
                            : 'border-slate-200 hover:border-amber-300 hover:bg-slate-50/50'
                        }`}
                      >
                        <div className="pr-4">
                          <span className={`font-semibold block ${isSelected ? 'text-amber-900' : 'text-slate-800'}`}>
                            {opt.label}
                          </span>
                          {opt.description && (
                            <span className="text-xs text-slate-500 mt-1 block">
                              {opt.description}
                            </span>
                          )}
                        </div>
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                          isSelected 
                            ? 'border-amber-500 bg-amber-500 text-white' 
                            : 'border-slate-300 text-transparent group-hover:border-amber-500 group-hover:text-amber-500'
                        }`}>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </button>
                    );
                  })}

                  {/* Multi Select Step */}
                  {currentStep.type === 'multi' && (
                    <>
                      <div className="space-y-3">
                        {currentStep.options?.map((opt) => {
                          const isSelected = ((answers[currentStep.id] as string[]) || []).includes(opt.value);
                          return (
                            <button
                              key={opt.value}
                              onClick={() => handleToggleMultiOption(opt.value)}
                              className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition cursor-pointer ${
                                isSelected 
                                  ? 'border-amber-500 bg-amber-50/30' 
                                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                              }`}
                            >
                              <div>
                                <span className={`font-semibold block ${isSelected ? 'text-amber-900' : 'text-slate-800'}`}>
                                  {opt.label}
                                </span>
                                {opt.description && (
                                  <span className="text-xs text-slate-500 mt-1 block">
                                    {opt.description}
                                  </span>
                                )}
                              </div>
                              <div className={`w-6 h-6 rounded-md border flex items-center justify-center transition ${
                                isSelected 
                                  ? 'border-amber-500 bg-amber-500 text-white' 
                                  : 'border-slate-300 text-transparent'
                              }`}>
                                <Check className="w-4 h-4" />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                      <div className="pt-4 flex justify-end">
                        <button
                          onClick={handleNext}
                          disabled={!answers[currentStep.id] || (answers[currentStep.id] as string[]).length === 0}
                          className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
                        >
                          Continue
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  )}

                  {/* Form Step (Step 8 of 8) */}
                  {currentStep.type === 'form' && (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                            Full Name
                          </label>
                          <div className="relative">
                            <User className="absolute left-3.5 top-3.5 text-slate-400 w-5 h-5" />
                            <input
                              type="text"
                              name="name"
                              value={leadInfo.name}
                              onChange={handleFormChange}
                              placeholder="John Doe"
                              className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition ${
                                formErrors.name ? 'border-red-500' : 'border-slate-200'
                              }`}
                            />
                          </div>
                          {formErrors.name && (
                            <span className="text-xs text-red-500 mt-1 block">{formErrors.name}</span>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                            Business Email
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-3.5 text-slate-400 w-5 h-5" />
                            <input
                              type="email"
                              name="email"
                              value={leadInfo.email}
                              onChange={handleFormChange}
                              placeholder="john@company.com"
                              className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition ${
                                formErrors.email ? 'border-red-500' : 'border-slate-200'
                              }`}
                            />
                          </div>
                          {formErrors.email && (
                            <span className="text-xs text-red-500 mt-1 block">{formErrors.email}</span>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                            Phone Number
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3.5 top-3.5 text-slate-400 w-5 h-5" />
                            <input
                              type="tel"
                              name="phone"
                              value={leadInfo.phone}
                              onChange={handleFormChange}
                              placeholder="+1 (555) 000-0000"
                              className={`w-full pl-11 pr-4 py-3 rounded-xl border bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition ${
                                formErrors.phone ? 'border-red-500' : 'border-slate-200'
                              }`}
                            />
                          </div>
                          {formErrors.phone && (
                            <span className="text-xs text-red-500 mt-1 block">{formErrors.phone}</span>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                            Your Location
                          </label>
                          <div className="relative">
                            <Globe className="absolute left-3.5 top-3.5 text-slate-400 w-5 h-5" />
                            <input
                              type="text"
                              name="country"
                              value={leadInfo.country}
                              onChange={handleFormChange}
                              placeholder="United States"
                              className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition"
                            />
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full mt-6 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold py-4 rounded-xl shadow-lg shadow-amber-500/25 transition cursor-pointer"
                      >
                        Generate Custom Checklist
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </form>
                  )}

                </div>

                {/* Footer Notes */}
                {currentStep.footerNote && currentStep.type !== 'form' && (
                  <p className="text-center text-xs text-slate-400 mt-6">
                    {currentStep.footerNote}
                  </p>
                )}
              </div>

              {/* Bottom Copyright */}
              <div className="border-t border-slate-100 bg-slate-50 py-4 px-6 text-center text-xs text-slate-400">
                Created by Business Setup Worldwide
              </div>
            </motion.div>
          )}

          {/* SCREEN 10: CUSTOM INTERACTIVE DASHBOARD */}
          {currentScreen === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-6xl flex flex-col gap-6"
            >
              {/* Upper Stats Banner */}
              <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl shadow-slate-950/10">
                <div>
                  <span className="text-amber-400 text-xs font-semibold tracking-wider uppercase block mb-1">
                    Incorporation Dashboard
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                    BVI Company Formation Checklist
                  </h1>
                  <p className="text-slate-300 text-sm max-w-xl">
                    Follow this checklist customized for <span className="font-semibold text-white">{leadInfo.name}</span> to incorporate your offshore company.
                  </p>
                </div>
                
                {/* Progress Circle & Text */}
                <div className="flex items-center gap-4 bg-slate-800/80 p-4 rounded-xl border border-slate-700 w-full md:w-auto">
                  <div className="relative w-14 h-14 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="28" cy="28" r="24" className="stroke-slate-700" strokeWidth="4" fill="transparent" />
                      <circle 
                        cx="28" 
                        cy="28" 
                        r="24" 
                        className="stroke-amber-500 transition-all duration-500" 
                        strokeWidth="4" 
                        fill="transparent" 
                        strokeDasharray={2 * Math.PI * 24}
                        strokeDashoffset={2 * Math.PI * 24 * (1 - progressPercent / 100)}
                      />
                    </svg>
                    <span className="absolute text-sm font-bold">{progressPercent}%</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block uppercase font-medium">Progress</span>
                    <span className="font-semibold text-sm block">
                      {completedCount} of {checklistTasks.length} Completed
                    </span>
                  </div>
                </div>
              </div>

              {/* Lower Section Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Tasks List (Left Side) */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col gap-4">
                  <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
                    <span>Required Steps</span>
                    <span className="text-xs font-normal text-slate-400">Click to toggle status</span>
                  </h2>

                  <div className="divide-y divide-slate-100">
                    {checklistTasks.map((task) => {
                      const isActive = activeTaskDetail === task.id;
                      const isCompleted = task.status === 'completed';

                      return (
                        <div key={task.id} className="py-3.5 first:pt-0 last:pb-0">
                          <div className="flex items-start gap-4">
                            {/* Checkbox */}
                            <button
                              onClick={() => toggleTaskStatus(task.id)}
                              className={`mt-1 w-6 h-6 rounded-full border flex items-center justify-center transition cursor-pointer flex-shrink-0 ${
                                isCompleted 
                                  ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm' 
                                  : 'border-slate-300 hover:border-amber-500 hover:bg-slate-50'
                              }`}
                            >
                              <Check className="w-4 h-4" />
                            </button>

                            {/* Task Info */}
                            <div className="flex-grow">
                              <div className="flex justify-between items-start">
                                <button
                                  onClick={() => setActiveTaskDetail(isActive ? null : task.id)}
                                  className={`text-left font-semibold cursor-pointer hover:text-amber-600 transition flex items-center gap-1.5 ${
                                    isCompleted ? 'text-slate-400 line-through' : 'text-slate-800'
                                  }`}
                                >
                                  {task.title}
                                  {task.expertRequired && (
                                    <span className="text-[10px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider flex-shrink-0">
                                      BSW Assisted
                                    </span>
                                  )}
                                </button>
                                <button
                                  onClick={() => setActiveTaskDetail(isActive ? null : task.id)}
                                  className="text-xs text-slate-400 hover:text-slate-700 cursor-pointer font-medium"
                                >
                                  {isActive ? 'Hide' : 'Details'}
                                </button>
                              </div>

                              {/* Task Detail Body */}
                              <AnimatePresence>
                                {isActive && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                  >
                                    <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                                      {task.description}
                                    </p>
                                    {task.expertRequired && (
                                      <div className="mt-3 p-3 bg-amber-50/50 rounded-lg border border-amber-100 text-xs text-slate-600 flex items-start gap-2">
                                        <Info className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                                        <span>
                                          This is a legally controlled process in the BVI. **Business Setup Worldwide** coordinates this step directly to ensure swift compliance.
                                        </span>
                                      </div>
                                    )}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sidebar Summary & CTA (Right Side) */}
                <div className="flex flex-col gap-6">
                  
                  {/* Setup Summary Panel */}
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                    <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-slate-400" />
                      Company Specifications
                    </h3>
                    <ul className="space-y-3 text-sm">
                      <li className="flex justify-between items-center py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Jurisdiction</span>
                        <span className="font-semibold text-slate-800">BVI Offshore</span>
                      </li>
                      <li className="flex justify-between items-center py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Residency</span>
                        <span className="font-semibold text-slate-800 capitalize">
                          {answers[2] as string}
                        </span>
                      </li>
                      <li className="flex justify-between items-center py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Activity Class</span>
                        <span className="font-semibold text-slate-800 capitalize">
                          {((answers[1] as string) || '').replace('_', ' ')}
                        </span>
                      </li>
                      <li className="flex justify-between items-center py-1.5 border-b border-slate-50">
                        <span className="text-slate-500">Share Capital</span>
                        <span className="font-semibold text-slate-800 capitalize">
                          {answers[4] as string === 'standard' ? '$50,000 Cap' : 'Custom / Variable'}
                        </span>
                      </li>
                      <li className="flex justify-between items-center py-1.5">
                        <span className="text-slate-500">Pref. Banking</span>
                        <span className="font-semibold text-slate-800 capitalize">
                          {answers[6] as string === 'neobank' ? 'EMI / Neobank' : answers[6] as string}
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* High Quality Call-To-Action Card */}
                  <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-6 text-white shadow-lg shadow-amber-500/20 relative overflow-hidden">
                    {/* Visual pattern overlay */}
                    <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-8 translate-x-8">
                      <ShieldCheck className="w-48 h-48" />
                    </div>

                    <span className="bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider inline-block mb-3">
                      Expert Guidance
                    </span>
                    <h3 className="font-bold text-xl mb-2 leading-tight">
                      Free Consultation with Business Setup Worldwide
                    </h3>
                    <p className="text-amber-50 text-xs leading-relaxed mb-6">
                      BVI banking regulations, economic substance audits, and customized structure configurations require expert hands. Secure a zero-cost strategy session with our specialist team.
                    </p>

                    <button
                      onClick={() => setIsBookingOpen(true)}
                      className="w-full bg-white hover:bg-slate-50 text-slate-900 font-bold py-3.5 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer text-sm"
                    >
                      <CalendarCheck className="w-4.5 h-4.5 text-amber-500" />
                      Book Consult Session
                    </button>
                    
                    <a 
                      href="https://www.businesssetup.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center text-[11px] text-amber-100 hover:text-white mt-4 font-medium transition cursor-pointer"
                    >
                      Or speak with us on businesssetup.com
                    </a>
                  </div>

                  {/* Actions / Export list */}
                  <div className="bg-slate-100 rounded-xl p-4 flex flex-col gap-2">
                    <button 
                      onClick={() => window.print()}
                      className="w-full flex items-center justify-between text-xs font-semibold text-slate-600 hover:text-slate-900 p-2 hover:bg-slate-200/50 rounded transition cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Print / Save Checklist
                      </span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Link copied to clipboard!');
                      }}
                      className="w-full flex items-center justify-between text-xs font-semibold text-slate-600 hover:text-slate-900 p-2 hover:bg-slate-200/50 rounded transition cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Share2 className="w-4 h-4" />
                        Share Progress
                      </span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

              </div>

              {/* Bottom Support Info */}
              <div className="text-center text-xs text-slate-400 mt-4">
                © {new Date().getFullYear()} Business Setup Worldwide. All rights reserved. businesssetup.com
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* BOOKING CONSULTATION MODAL */}
      {isBookingOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden border border-slate-100"
          >
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-500" />
                <h3 className="font-bold text-lg">Schedule Consultation</h3>
              </div>
              <button 
                onClick={() => setIsBookingOpen(false)}
                className="text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {bookingSuccess ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg mb-1">Session Requested!</h4>
                  <p className="text-slate-500 text-sm">
                    A BSW corporate expert will reach out to you within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Choose a preferred date and time. Our specialist will contact you via email or phone to confirm the meeting details.
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Preferred Date
                    </label>
                    <input 
                      type="date" 
                      required
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition text-sm bg-slate-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                      Preferred Time Slot
                    </label>
                    <select
                      required
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full p-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition text-sm bg-slate-50"
                    >
                      <option value="">Select a slot</option>
                      <option value="morning">Morning (09:00 AM - 12:00 PM)</option>
                      <option value="afternoon">Afternoon (12:00 PM - 04:00 PM)</option>
                      <option value="evening">Evening (04:00 PM - 07:00 PM)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3.5 rounded-xl shadow-md transition cursor-pointer text-sm"
                  >
                    Confirm Appointment Slot
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
