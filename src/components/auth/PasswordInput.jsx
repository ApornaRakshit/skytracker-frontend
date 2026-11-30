
import { useState } from 'react';
import {
  Lock,
  Eye,
  EyeOff
} from 'lucide-react';

import LoginInput from './LoginInput';

export default function PasswordInput({
  id = 'admin-password',
  label = 'Password',
  value,
  onChange,
  placeholder = 'Enter your password',
  required = true,
  error
}) {
  const [show, setShow] = useState(false);

  return (
    <LoginInput
      id={id}
      label={label}
      type={show ? 'text' : 'password'}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      icon={Lock}
      required={required}
      error={error}
      autoComplete="current-password"
      rightElement={
        <button
          type="button"
          className="aw-password-toggle"
          onClick={() => setShow((prev) => !prev)}
          aria-label={
            show ? 'Hide password' : 'Show password'
          }
        >
          {show ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}
        </button>
      }
    />
  );
}
