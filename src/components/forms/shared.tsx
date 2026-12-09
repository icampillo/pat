'use client';
import { useId } from 'react';
export type SaveAction = (
  path: string,
  method: string,
  data: unknown,
  version?: number,
) => Promise<{ id?: string }>;
export const nowLocal = (value?: string) => {
  const date = value ? new Date(value) : new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};
export function Field({
  label,
  name = '',
  value = '',
  type = 'text',
  required = false,
  help,
  min,
  onChange,
}: {
  label: string;
  name?: string;
  value?: string;
  type?: string;
  required?: boolean;
  help?: string;
  min?: string;
  onChange?: (value: string) => void;
}) {
  const id = useId();
  return (
    <label htmlFor={id}>
      <span>{label}</span>
      <input
        id={id}
        aria-describedby={help ? id + '-help' : undefined}
        aria-label={label}
        name={name}
        {...(onChange ? { value } : { defaultValue: value })}
        onChange={onChange && ((event) => onChange(event.target.value))}
        min={min}
        type={type}
        inputMode={
          ['quantity', 'acquisitionCost', 'meta.weightGrams', 'meta.purity'].includes(name)
            ? 'decimal'
            : undefined
        }
        required={required}
        step={type === 'number' ? 'any' : undefined}
      />
      {help && <small id={id + '-help'}>{help}</small>}
    </label>
  );
}
