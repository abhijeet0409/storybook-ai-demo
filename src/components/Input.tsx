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
}: InputProps) => (
  <div className="input-group">
    <label>
      {label}
      {required && ' *'}
    </label>

    <input
      placeholder={placeholder}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange?.(e.target.value)}
      aria-invalid={!!error}
      aria-describedby={error ? `${label}-error` : undefined}
    />

    {error && (
      <span id={`${label}-error`} className="input-error">
        {error}
      </span>
    )}
  </div>
);