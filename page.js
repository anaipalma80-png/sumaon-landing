'use client';

import { useState } from 'react';

const BASE44_APP_ID = '6a0181abc0001be3d0f1fd52';
const BASE44_API_KEY = '2ab9b83dcfc84844961553527e899fb8';

const CHALLENGE_TO_MODULE = {
  leads: 'SUMA Prospecting OS',
  closing: 'SUMA Sales OS',
  team: 'SUMA Leaders OS',
  operations: 'SUMA Team Management OS',
  hiring: 'SUMA HR OS',
};

export default function DiagnosisForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ challenge: '', teamSize: '', name: '', email: '' });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step === 1 && !formData.challenge) {
      setError('Please select a challenge');
      return;
    }
    if (step === 2 && !formData.teamSize) {
      setError('Please select team size');
      return;
    }
    setError('');
    setStep(step + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email) {
      setError('Name and email are required');
      return;
    }

    setLoading(true);

    try {
      const recommendedModule = CHALLENGE_TO_MODULE[formData.challenge] || 'SUMA Leaders OS';

      const response = await fetch('https://api.base44.com/v1/entities/DiagnosisForm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api_key': BASE44_API_KEY,
        },
        body: JSON.stringify({
          appId: BASE44_APP_ID,
          data: {
            name: formData.name,
            email: formData.email,
            challenge: formData.challenge,
            teamSize: formData.teamSize,
            recommendedModule: recommendedModule,
            source: 'landing-sumaon',
          },
        }),
      });

      if (!response.ok) throw new Error('Failed to submit form');

      setSubmitted(true);
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="diagnosis" className="py-24 px-6 bg-white">
        <div className="max-w-lg mx-auto text-center">
          <div className="mb-6">
            <svg className="w-16 h-16 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-black mb-4">Check your email!</h2>
          <p className="text-gray-600 mb-8">We've sent your personalized recommendation and next steps to <span className="font-semibold">{formData.email}</span>.</p>
          <p className="text-gray-500 mb-8">Or schedule a 20-minute diagnosis with Ana directly:</p>
          <a href="https://calendly.com/ana-palma/diagnosis" target="_blank" rel="noopener noreferrer" className="btn-primary-lg btn-primary inline-block">SCHEDULE WITH ANA</a>
          <button onClick={() => { setSubmitted(false); setStep(1); setFormData({ challenge: '', teamSize: '', name: '', email: '' }); }} className="block mt-6 text-violet-600 font-semibold hover:text-orange-600 transition">Submit another diagnosis</button>
        </div>
      </section>
    );
  }

  return (
    <section id="diagnosis" className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-black mb-4">What's your biggest challenge?</h2>
          <p className="text-lg text-gray-600">Answer 3 quick questions and we'll recommend the right SUMAON module for you.</p>
        </div>

        <div className="mb-12">
          <div className="flex gap-2 mb-4">
            {[1, 2, 3].map((num) => (
              <div key={num} className={`h-2 flex-1 rounded-full transition-all ${num <= step ? 'bg-gradient-to-r from-violet-600 to-magenta-600' : 'bg-gray-200'}`}></div>
            ))}
          </div>
          <p className="text-sm text-gray-500 text-center">Step {step} of 3</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 premium-shadow">
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-black">What's your primary challenge?</h3>
              <div className="space-y-3">
                {[
                  { value: 'leads', label: 'Generating enough leads' },
                  { value: 'closing', label: 'Closing bigger deals' },
                  { value: 'team', label: 'Building a stronger team' },
                  { value: 'operations', label: 'Managing operations better' },
                  { value: 'hiring', label: 'Hiring & retaining talent' },
                ].map((option) => (
                  <label key={option.value} className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-violet-50 transition">
                    <input type="radio" name="challenge" value={option.value} checked={formData.challenge === option.value} onChange={(e) => handleChange('challenge', e.target.value)} className="w-5 h-5 text-violet-600 accent-violet-600" />
                    <span className="font-medium text-gray-700">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-black">How many people on your team?</h3>
              <select value={formData.teamSize} onChange={(e) => handleChange('teamSize', e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent">
                <option value="">Select team size...</option>
                <option value="3-5">3–5 people</option>
                <option value="6-10">6–10 people</option>
                <option value="11-15">11–15 people</option>
                <option value="16-25">16–25 people</option>
                <option value="25+">25+ people</option>
              </select>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-black">Almost there! Tell us about you.</h3>
              <div>
                <label className="block text-sm font-semibold text-black mb-2">Name</label>
                <input type="text" value={formData.name} onChange={(e) => handleChange('name', e.target.value)} placeholder="Your name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-black mb-2">Work Email</label>
                <input type="email" value={formData.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="your.email@company.com" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent" />
              </div>
            </div>
          )}

          {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>}

          <div className="flex gap-4 pt-8 mt-8 border-t border-gray-200">
            {step > 1 && (
              <button type="button" onClick={() => { setStep(step - 1); setError(''); }} className="flex-1 px-6 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition">Back</button>
            )}
            {step < 3 && <button type="button" onClick={handleNext} className="flex-1 btn-primary">Continue</button>}
            {step === 3 && <button type="submit" disabled={loading} className="flex-1 btn-primary-lg btn-primary disabled:opacity-50">{loading ? 'Submitting...' : 'GET MY RECOMMENDATION'}</button>}
          </div>
        </form>
      </div>
    </section>
  );
}
