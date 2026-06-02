import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import './EmailBox.css';

interface EmailBoxProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  id?: string;
}

export default function EmailBox({
  value,
  onChange,
  placeholder = 'example@domain.com',
  label = 'البريد الإلكتروني',
  error,
  id = 'email-input-field'
}: EmailBoxProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="email-box-container">
      <div className="flex justify-between items-center px-1">
        {error && <span className="text-red-400 text-xs font-medium animate-pulse">{error}</span>}
        <label htmlFor={id} className="email-label text-right ml-auto">
          {label}
        </label>
      </div>

      <div className={`email-input-wrapper ${isFocused ? 'focused' : ''} ${error ? 'border-red-500/50' : ''}`}>
        <input
          id={id}
          type="email"
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="email-input flex-grow focus:ring-0 focus:outline-none"
          required
        />
        <Mail className="email-icon w-5 h-5 ml-2 mr-1" />
      </div>
    </div>
  );
}
