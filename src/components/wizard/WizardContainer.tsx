'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserPreferences, INITIAL_PREFERENCES } from '@/types';
import StepHousing from './steps/StepHousing';
import StepLifestyle from './steps/StepLifestyle';
import StepPriorities from './steps/StepPriorities';
import styles from './Wizard.module.css';

export default function WizardContainer() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [preferences, setPreferences] = useState<UserPreferences>(INITIAL_PREFERENCES);

    const totalSteps = 3;

    const updatePreferences = (updates: Partial<UserPreferences>) => {
        setPreferences((prev) => ({ ...prev, ...updates }));
    };

    const nextStep = () => {
        if (currentStep < totalSteps) {
            setCurrentStep((prev) => prev + 1);
        } else {
            console.log('Preferencias Finales:', preferences);
            sessionStorage.setItem('userPreferences', JSON.stringify(preferences));
            router.push('/resultados');
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep((prev) => prev - 1);
        }
    };

    const handleStepClick = (step: number) => {
        setCurrentStep(step);
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return <StepHousing data={preferences} update={updatePreferences} />;
            case 2:
                return <StepLifestyle data={preferences} update={updatePreferences} />;
            case 3:
                return <StepPriorities data={preferences} update={updatePreferences} />;
            default:
                return null;
        }
    };

    const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1 className={styles.title}>Encuentra tu Barrio Ideal</h1>
                <p className={styles.subtitle}>Paso {currentStep} de {totalSteps}</p>
            </header>

            <div className={styles.progressContainer}>
                <div className={styles.progressLine}>
                    <div
                        className={styles.progressFill}
                        style={{ width: `${progressPercentage}%` }}
                    />
                </div>
                {[1, 2, 3].map((step) => (
                    <button
                        key={step}
                        className={`
              ${styles.stepIndicator} 
              ${currentStep === step ? styles.stepActive : ''}
              ${step < currentStep ? styles.stepCompleted : ''}
            `}
                        onClick={() => handleStepClick(step)}
                        aria-label={`Ir al paso ${step}`}
                        aria-current={currentStep === step ? 'step' : undefined}
                        type="button"
                    >
                        {step < currentStep ? '✓' : step}
                    </button>
                ))}
            </div>

            <div className={styles.stepContent}>
                {renderStep()}
            </div>

            <div className={styles.actions}>
                <button
                    className={styles.prevButton}
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    style={{ visibility: currentStep === 1 ? 'hidden' : 'visible' }}
                >
                    Atrás
                </button>

                <button className={styles.nextButton} onClick={nextStep}>
                    {currentStep === totalSteps ? 'Buscar mi Barrio' : 'Siguiente'}
                </button>
            </div>
        </div>
    );
}
