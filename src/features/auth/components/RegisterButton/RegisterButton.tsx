import React from 'react';
import { UserPlus } from 'lucide-react';
import './RegisterButton.css';

interface RegisterButtonProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  label?: string;
}

export default function RegisterButton({
  onClick,
  disabled = false,
  label = 'إنشاء حساب مؤسسة جديد'
}: RegisterButtonProps) {
  return (
    <div className="register-btn-container">
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        className="register-secondary-btn focus:outline-none focus:ring-1 focus:ring-white/[0.1]"
      >
        <UserPlus className="w-4 h-4" />
        <span>{label}</span>
      </button>
    </div>
  );
}
