'use client';

import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

interface ApplicationForm {
  name: string;
  email: string;
  phone: string;
  aadhaar: string;
  dateOfBirth: string;
  category: string;
  income: string;
  institution: string;
  courseName: string;
  courseYear: string;
  documents: File[];
}

export function EnhancedScholarshipApplication() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<ApplicationForm>({
    name: '',
    email: '',
    phone: '',
    aadhaar: '',
    dateOfBirth: '',
    category: 'general',
    income: '',
    institution: '',
    courseName: '',
    courseYear: '1',
    documents: [],
  });

  const handleInputChange = (field: keyof ApplicationForm, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setForm(prev => ({
        ...prev,
        documents: [...prev.documents, ...Array.from(files)]
      }));
      toast.success(`${files.length} document(s) added`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Application submitted successfully!');
      setStep(4);
    } catch (error) {
      toast.error('Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-5d py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <h1 className="holographic-text text-4xl font-bold">Government Scholarship Portal</h1>
          <p className="text-gray-300">Complete your application with instant verification</p>
        </div>

        {/* Progress Indicator */}
        <div className="glass-india rounded-2xl p-6 border-2 mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    s <= step
                      ? 'bg-gradient-india text-white-100 shadow-lg shadow-saffron/50'
                      : 'bg-dark-800 text-gray-500 border-2 border-gray-700'
                  }`}
                >
                  {s < step ? '✓' : s}
                </div>
                {s < 4 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-all ${
                      s < step ? 'bg-gradient-india' : 'bg-gray-700'
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-400">
            <span>Personal Info</span>
            <span>Academic Details</span>
            <span>Documents</span>
            <span>Submit</span>
          </div>
        </div>

        {/* Form Content */}
        {step === 1 && (
          <div className="glass-india rounded-3xl p-8 border-2 space-y-6">
            <h2 className="holographic-text text-2xl font-bold">Personal Information</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border-2 border-gray-600 text-white-100 focus:border-saffron outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border-2 border-gray-600 text-white-100 focus:border-saffron outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border-2 border-gray-600 text-white-100 focus:border-saffron outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Aadhaar Number *</label>
                  <input
                    type="text"
                    value={form.aadhaar}
                    onChange={(e) => handleInputChange('aadhaar', e.target.value.slice(0, 12))}
                    placeholder="XXXX XXXX XXXX"
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border-2 border-gray-600 text-white-100 focus:border-saffron outline-none transition-all font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Date of Birth *</label>
                  <input
                    type="date"
                    value={form.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border-2 border-gray-600 text-white-100 focus:border-saffron outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Category *</label>
                  <select
                    value={form.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border-2 border-gray-600 text-white-100 focus:border-saffron outline-none transition-all"
                  >
                    <option value="general">General</option>
                    <option value="obc">OBC</option>
                    <option value="sc">SC</option>
                    <option value="st">ST</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-200 mb-2">Annual Family Income *</label>
                <input
                  type="number"
                  value={form.income}
                  onChange={(e) => handleInputChange('income', e.target.value)}
                  placeholder="Enter in INR"
                  className="w-full px-4 py-3 rounded-xl bg-dark-800 border-2 border-gray-600 text-white-100 focus:border-saffron outline-none transition-all"
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 rounded-xl bg-gradient-india text-white-100 font-bold hover:shadow-lg hover:shadow-saffron/50 transition-all"
                >
                  Next →
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="glass-india rounded-3xl p-8 border-2 space-y-6">
            <h2 className="holographic-text text-2xl font-bold">Academic Details</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Institution Name *</label>
                  <input
                    type="text"
                    value={form.institution}
                    onChange={(e) => handleInputChange('institution', e.target.value)}
                    placeholder="College/University name"
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border-2 border-gray-600 text-white-100 focus:border-saffron outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Course Name *</label>
                  <input
                    type="text"
                    value={form.courseName}
                    onChange={(e) => handleInputChange('courseName', e.target.value)}
                    placeholder="B.Tech, B.A., etc."
                    className="w-full px-4 py-3 rounded-xl bg-dark-800 border-2 border-gray-600 text-white-100 focus:border-saffron outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-200 mb-2">Current Year *</label>
                <select
                  value={form.courseYear}
                  onChange={(e) => handleInputChange('courseYear', e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-dark-800 border-2 border-gray-600 text-white-100 focus:border-saffron outline-none transition-all"
                >
                  <option value="1">1st Year</option>
                  <option value="2">2nd Year</option>
                  <option value="3">3rd Year</option>
                  <option value="4">4th Year</option>
                </select>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 rounded-xl border-2 border-gray-600 text-gray-300 font-bold hover:border-ashoka hover:text-ashoka transition-all"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 rounded-xl bg-gradient-india text-white-100 font-bold hover:shadow-lg hover:shadow-saffron/50 transition-all"
                >
                  Next →
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 3 && (
          <div className="glass-india rounded-3xl p-8 border-2 space-y-6">
            <h2 className="holographic-text text-2xl font-bold">Upload Documents</h2>
            <form className="space-y-6">
              <div className="border-2 border-dashed border-saffron rounded-2xl p-8 text-center">
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="doc-upload"
                />
                <label htmlFor="doc-upload" className="cursor-pointer">
                  <div className="text-4xl mb-3">📄</div>
                  <p className="text-gray-300 font-semibold">Upload Documents</p>
                  <p className="text-gray-400 text-sm">Drag and drop or click to select</p>
                </label>
              </div>

              {form.documents.length > 0 && (
                <div className="space-y-2">
                  <p className="font-semibold text-gray-200">Uploaded Documents:</p>
                  {form.documents.map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-dark-800 rounded-lg">
                      <span className="text-gray-300">📎 {doc.name}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setForm(prev => ({
                            ...prev,
                            documents: prev.documents.filter((_, i) => i !== idx)
                          }));
                        }}
                        className="text-red-400 hover:text-red-300"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 rounded-xl border-2 border-gray-600 text-gray-300 font-bold hover:border-ashoka hover:text-ashoka transition-all"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="flex-1 py-3 rounded-xl bg-gradient-india text-white-100 font-bold hover:shadow-lg hover:shadow-saffron/50 transition-all"
                >
                  Review & Submit →
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 4 && (
          <div className="glass-india rounded-3xl p-8 border-2 space-y-6">
            <div className="text-center space-y-4">
              <div className="text-6xl animate-pulse">✓</div>
              <h2 className="holographic-text text-3xl font-bold">Application Submitted!</h2>
              <p className="text-gray-300">Your scholarship application has been successfully submitted</p>
              <p className="text-saffron-light font-semibold">Reference ID: APP-{Date.now()}</p>
            </div>

            <div className="bg-green-india/10 border-l-4 border-green-india rounded p-4 text-sm text-gray-300">
              📧 A confirmation email has been sent to {form.email}
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 p-4 bg-dark-800/50 rounded-lg">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-semibold text-gray-200">Application Status</p>
                  <p className="text-sm text-gray-400">Under Review - You'll be notified of any updates</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-dark-800/50 rounded-lg">
                <span className="text-2xl">⏱️</span>
                <div>
                  <p className="font-semibold text-gray-200">Processing Time</p>
                  <p className="text-sm text-gray-400">Usually 7-10 business days</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => window.location.href = '/dashboard'}
              className="w-full py-4 rounded-xl bg-gradient-india text-white-100 font-bold hover:shadow-lg hover:shadow-saffron/50 transition-all"
            >
              Return to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
