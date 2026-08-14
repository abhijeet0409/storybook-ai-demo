export interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

export const Button = ({
  label,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  onClick,
}: ButtonProps) => (
  <button
    className={`btn btn-${variant} btn-${size}`}
    disabled={disabled || isLoading}
    onClick={onClick}
  >
    {isLoading ? 'Loading...' : label}
  </button>
);