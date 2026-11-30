
export default function LoginInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  icon: Icon,
  required = false,
  error,
  rightElement,
  autoComplete = 'off'
}) {
  return (
    <div className="aw-input-group">

      {label && (
        <label
          htmlFor={id}
          className="aw-input-label"
        >
          {label}
        </label>
      )}

      <div
        className={`aw-input-wrapper ${
          error ? 'aw-input-invalid' : ''
        }`}
      >

        {Icon && (
          <Icon
            size={19}
            className="aw-input-icon"
          />
        )}

        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${id}-error` : undefined
          }
          className="aw-login-input"
        />

        {rightElement && (
          <div className="aw-input-right">
            {rightElement}
          </div>
        )}

      </div>

      {error && (
        <p
          id={`${id}-error`}
          className="aw-field-error"
        >
          {error}
        </p>
      )}

    </div>
  );
}
