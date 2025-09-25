import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Step {
  id: number;
  title: string;
  description: string;
}

interface StepWizardProps {
  currentStep: number;
  steps: Step[];
  onStepClick: (step: number) => void;
}

export const StepWizard: React.FC<StepWizardProps> = ({ currentStep, steps, onStepClick }) => {
  return (
    <div className="w-full py-8">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            {/* Step Circle */}
            <div
              className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 cursor-pointer transition-all duration-300 ${
                currentStep >= step.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg'
                  : 'bg-white border-gray-300 text-gray-500 hover:border-blue-400'
              }`}
              onClick={() => onStepClick(step.id)}
            >
              <span className="text-sm font-bold">{step.id}</span>
              
              {/* Step Title & Description */}
              <div className="absolute top-16 left-1/2 transform -translate-x-1/2 text-center min-w-max">
                <h3 className={`text-sm font-semibold ${
                  currentStep >= step.id ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {step.title}
                </h3>
                <p className="text-xs text-gray-400 mt-1">{step.description}</p>
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-4 transition-all duration-300 ${
                currentStep > step.id ? 'bg-blue-600' : 'bg-gray-300'
              }`} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};