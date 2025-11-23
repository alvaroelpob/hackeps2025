import WizardContainer from '@/components/wizard/WizardContainer';

export default function EncuentraTuCasaPage() {
    return (
        <main style={{
            minHeight: '100vh',
            padding: '4rem 1rem',
            backgroundColor: 'var(--bg-surface)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start'
        }}>
            <WizardContainer />
        </main>
    );
}
