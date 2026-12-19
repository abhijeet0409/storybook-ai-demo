import { useId } from 'react';

export interface InputProps {
  label: string;
  placeholder?: string;
  value?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  onChange?: (value: string) => void;
}

export const Input = ({
  label,
  placeholder,
  value,
  error,
  disabled = false,
  required = false,
  onChange,
}: InputProps) => {
  const inputId = useId();
  const errorId = inputId + '-error';

  return (
    <div className="input-group">
      <label htmlFor={inputId}>
        {label}
        {required && ' *'}
      </label>

      <input
        id={inputId}
        required={required}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
      />

      {error && (
        <span id={errorId} className="input-error">
          {error}
        </span>
      )}
    </div>
  );
};
