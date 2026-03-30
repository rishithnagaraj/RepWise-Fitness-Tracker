type TextInputProps = {
  label: string;
  placeholder?: string;
};

export default function TextInput({ label, placeholder }: TextInputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">{label}</label>
      <input
        className="rounded-md border px-3 py-2"
        placeholder={placeholder}
      />
    </div>
  );
}
