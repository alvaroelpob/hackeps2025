'use client';

import { useRouter } from 'next/navigation';
import styles from './HelpButton.module.css';

export default function HelpButton() {
    const router = useRouter();

    const handleClick = () => {
        router.push('/faq');
    };

    return (
        <button
            className={styles.helpButton}
            aria-label="Ayuda"
            type="button"
            onClick={handleClick}
        >
            <span className={styles.icon}>?</span>
        </button>
    );
}
