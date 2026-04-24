import React from 'react';
import clsx from 'clsx';

interface FormFieldProps {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({ label, required, hint, children, className }: FormFieldProps) {
  return (
    <div className={clsx('space-y-1.5', className)}>
      <label className="flex items-center gap-1 text-xs font-medium text-text-2">
        {label}
        {required && <span className="text-accent text-[10px]">*</span>}
      </label>
      {children}
      {hint && <p className="text-[10px] text-text-3">{hint}</p>}
    </div>
  );
}

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function TextInput({ error, className, ...props }: TextInputProps) {
  return (
    <input
      className={clsx(
        'w-full bg-surface-3 border text-text text-xs rounded-lg px-2.5 py-2 placeholder:text-text-3',
        'focus:outline-none transition-colors',
        error
          ? 'border-red-500/60 focus:border-red-500'
          : 'border-border focus:border-accent/60',
        className
      )}
      {...props}
    />
  );
}

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function TextArea({ className, ...props }: TextAreaProps) {
  return (
    <textarea
      className={clsx(
        'w-full bg-surface-3 border border-border text-text text-xs rounded-lg px-2.5 py-2',
        'placeholder:text-text-3 focus:outline-none focus:border-accent/60 transition-colors',
        'resize-none',
        className
      )}
      rows={3}
      {...props}
    />
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function Select({ options, placeholder, className, ...props }: SelectProps) {
  return (
    <select
      className={clsx(
        'w-full bg-surface-3 border border-border text-text text-xs rounded-lg px-2.5 py-2',
        'focus:outline-none focus:border-accent/60 transition-colors appearance-none cursor-pointer',
        className
      )}
      {...props}
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}

interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Toggle({ label, checked, onChange }: ToggleProps) {
  return (
    <label className="flex items-center justify-between cursor-pointer group">
      <span className="text-xs text-text-2 group-hover:text-text transition-colors">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={clsx(
          'relative w-9 h-5 rounded-full transition-colors duration-200 focus:outline-none',
          checked ? 'bg-accent' : 'bg-surface-3 border border-border'
        )}
      >
        <span
          className={clsx(
            'absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200',
            checked ? 'translate-x-4' : 'translate-x-0'
          )}
        />
      </button>
    </label>
  );
}
