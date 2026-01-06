'use client';

import { useRouter } from 'next/navigation';
import styles from './Modal.module.css';

type Props = {
  children: React.ReactNode;
  onClose?: () => void;
};

const Modal = ({ children, onClose }: Props) => {
  const router = useRouter();

  const handleClose = () => {
    if (onClose) {
      onClose();
    } else {
      router.back();
    }
  };

  return (
    <div className={styles.backdrop} onClick={handleClose}>
      <div
        className={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        {children}

        <button type="button" onClick={handleClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default Modal;
