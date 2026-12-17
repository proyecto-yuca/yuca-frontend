import { type InputHTMLAttributes } from 'react';

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  id: string;
  label: string;
  isLoading?: boolean;
}

export function Switch({ id, label, checked = false, disabled = false, isLoading = false, ...props }: SwitchProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative inline-flex items-center">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          disabled={disabled || isLoading}
          className="sr-only peer"
          {...props}
        />
        <label
          htmlFor={id}
          className={[
            'relative inline-flex h-6 w-11 items-center rounded-full transition-all',
            checked
              ? 'bg-sky-600'
              : 'bg-slate-200',
            disabled || isLoading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:shadow-sm',
          ].join(' ')}
        >
          {isLoading ? (
            <span className="absolute left-1 h-4 w-4 rounded-full bg-white animate-pulse" />
          ) : (
            <span
              className={[
                'inline-block h-4 w-4 transform rounded-full bg-white transition-all shadow-sm',
                checked ? 'translate-x-6' : 'translate-x-1',
                disabled ? '' : 'peer-hover:shadow-md',
              ].join(' ')}
            />
          )}
        </label>
      </div>
      <label htmlFor={id} className={[
        'text-sm font-medium',
        disabled || isLoading ? 'text-slate-400 cursor-not-allowed' : 'text-slate-900 cursor-pointer',
      ].join(' ')}>
        {label}
        {isLoading && <span className="ml-2 text-xs text-sky-600">conectando...</span>}
      </label>
    </div>
  );
}
