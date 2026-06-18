import { Check } from 'lucide-react';

export default function StepWizard({ currentStep, totalSteps = 3, labels = [] }) {
  return (
    <div className="step-wizard">
      <div className="step-wizard-bar">
        <div
          className="step-wizard-progress"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />
      </div>
      <div className="step-wizard-steps">
        {Array.from({ length: totalSteps }, (_, i) => {
          const step = i + 1;
          const isCompleted = step < currentStep;
          const isActive = step === currentStep;
          return (
            <div
              key={step}
              className={`step-wizard-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
            >
              <div className="step-wizard-circle">
                {isCompleted ? <Check size={14} /> : step}
              </div>
              {labels[i] && <span className="step-wizard-label">{labels[i]}</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
