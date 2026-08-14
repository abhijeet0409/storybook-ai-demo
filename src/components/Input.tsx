export interface InputProps {
  label: string;
  placeholder?: string;
  value?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
}

export const Input = ({
  label,
  placeholder,
  value,
  error,
  disabled = false,
  required = false,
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
      readOnly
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