"use client";

type FloatingInputProps = {
  label: string;
  name: string;
  type?: string;
  maxLength?: number;
};

export default function FloatingInput({
  label,
  name,
  type = "text",
  maxLength,
}: FloatingInputProps) {
  return (
    <div className="relative">
      <input
        type={type}
        name={name}
        required
        maxLength={maxLength}
        placeholder=" "
        className="peer w-full bg-transparent border border-white/30 rounded-xl px-4 pt-6 pb-2 text-white outline-none focus:border-teal-400 transition"
      />

      <label
        className="
        absolute left-4 top-4 text-gray-400 text-sm pointer-events-none
        transition-all duration-200
        peer-placeholder-shown:top-4
        peer-placeholder-shown:text-base
        peer-focus:top-1
        peer-focus:text-xs
        peer-focus:text-teal-400
        peer-not-placeholder-shown:top-1
        peer-not-placeholder-shown:text-xs
      "
      >
        {label}
      </label>
    </div>
  );
}