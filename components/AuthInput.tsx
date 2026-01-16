interface AuthInputProps {
  label: string;
  type?: "text" | "email" | "number";
  name?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function AuthInput({
  label,
  type = "text",
  name,
  placeholder,
  value,
  onChange,
}: AuthInputProps) {
  return (
    <div className="  flex flex-col justify-center items-center">
      <label className="font-medium text-xl ">{label}</label>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="px-5 py-3 rounded-md shadow-md bg-white outline-none"
      />
    </div>
  );
}
