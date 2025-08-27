import './input.css'

interface InputProps {
  type: string
  error?: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  value: string
}

export function Input({type, error, onChange, value}: InputProps) {
  return (
    <div>
      <input
        className="border-danger border-2 rounded input-input ms-2"
        type={type}
        onChange={onChange}
        value={value}
      />
      { error && <p>{ error }</p> }
    </div>
  )
}
