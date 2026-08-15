'use client';

import React, { useState } from 'react';
import { useJobFlow } from '@/context/JobFlowContext';
import { X, Sparkles, Upload, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, setIsLoggedIn, updateUserProfile, handleResumeUpload, isParsingResume } = useJobFlow();
  const [step, setStep] = useState<number>(0); // 0 = Auth choice, 1-6 = Onboarding wizard

  const [roleInput, setRoleInput] = useState('Senior Frontend Engineer');
  const [locationInput, setLocationInput] = useState('Bengaluru, India');
  const [remoteInput, setRemoteInput] = useState<'Remote' | 'Hybrid' | 'On-site' | 'Any'>('Remote');
  const [expInput, setExpInput] = useState(6);
  const [salaryInput, setSalaryInput] = useState(3000000);

  if (!isAuthModalOpen) return null;

  const handleFinishOnboarding = () => {
    updateUserProfile({
      title: roleInput,
      location: locationInput,
      remotePreference: remoteInput,
      yearsOfExperience: expInput,
      desiredSalaryMin: salaryInput,
    });
    setIsLoggedIn(true);
    setIsAuthModalOpen(false);
  };

  const handleFileDrop = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleResumeUpload(e.target.files[0]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
      <div className="relative w-full max-w-lg bg-card border border-border/80 rounded-3xl p-6 shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-5 right-5 p-2 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 0 ? (
          /* Step 0: Welcome & Auth options */
          <div className="space-y-6 text-center py-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-cyan-500 text-white flex items-center justify-center mx-auto shadow-glow-accent">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>

            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">Welcome to JobFlow AI</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Find the right job faster with AI-matched job discovery.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                onClick={() => setStep(1)}
                className="w-full py-3 px-4 rounded-xl font-semibold text-sm bg-primary text-primary-foreground hover:bg-emerald-600 transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>Create Account & Setup Profile</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setIsLoggedIn(true);
                  setIsAuthModalOpen(false);
                }}
                className="w-full py-3 px-4 rounded-xl font-semibold text-sm border border-border hover:bg-muted text-foreground transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </div>
          </div>
        ) : (
          /* Onboarding Steps 1 to 6 */
          <div className="space-y-6 py-2">
            {/* Step progress bar */}
            <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground mb-2">
              <span>Step {step} of 6</span>
              <span className="text-primary">{Math.round((step / 6) * 100)}% Complete</span>
            </div>
            <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-300"
                style={{ width: `${(step / 6) * 100}%` }}
              />
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold">1. What role are you looking for?</h3>
                <input
                  type="text"
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value)}
                  placeholder="e.g. Senior Frontend Engineer, Product Designer"
                  className="w-full p-3 rounded-xl bg-muted border border-border text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold">2. Where do you want to work?</h3>
                <input
                  type="text"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  placeholder="e.g. Bengaluru, San Francisco, Remote"
                  className="w-full p-3 rounded-xl bg-muted border border-border text-sm focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold">3. Preferred work arrangement?</h3>
                <div className="grid grid-cols-2 gap-3">
                  {(['Remote', 'Hybrid', 'On-site', 'Any'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setRemoteInput(mode)}
                      className={`p-3 rounded-xl border text-sm font-semibold text-center transition-all ${
                        remoteInput === mode
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold">4. Years of Experience?</h3>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min={0}
                    max={15}
                    value={expInput}
                    onChange={(e) => setExpInput(Number(e.target.value))}
                    className="flex-1 accent-emerald-500"
                  />
                  <span className="font-bold text-lg text-primary">{expInput} Years</span>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold">5. Target Minimum Salary?</h3>
                <div className="space-y-2">
                  <span className="font-bold text-xl text-emerald-500">
                    ₹{(salaryInput / 100000).toFixed(0)} Lakhs / year
                  </span>
                  <input
                    type="range"
                    min={500000}
                    max={10000000}
                    step={200000}
                    value={salaryInput}
                    onChange={(e) => setSalaryInput(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold">6. Upload your Resume (Optional)</h3>
                <label className="border-2 border-dashed border-border hover:border-primary/50 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors text-center bg-muted/30">
                  <Upload className="w-8 h-8 text-primary mb-2 animate-bounce" />
                  <span className="text-sm font-semibold">Drop PDF / DOCX resume here</span>
                  <span className="text-xs text-muted-foreground mt-1">AI will automatically parse skills & experience</span>
                  <input type="file" accept=".pdf,.docx" onChange={handleFileDrop} className="hidden" />
                </label>

                {isParsingResume && (
                  <div className="flex items-center justify-center gap-2 text-xs text-primary font-semibold">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Extracting skills & generating career match profile...</span>
                  </div>
                )}
              </div>
            )}

            {/* Wizard Navigation Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-border/50">
              <button
                onClick={() => setStep((prev) => Math.max(1, prev - 1))}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              {step < 6 ? (
                <button
                  onClick={() => setStep((prev) => prev + 1)}
                  className="px-5 py-2.5 rounded-xl font-semibold text-xs bg-primary text-primary-foreground hover:bg-emerald-600 flex items-center gap-1 transition-all"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinishOnboarding}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-glow-accent hover:opacity-90 flex items-center gap-1 transition-all"
                >
                  Complete Setup <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
