import { CountryPicker } from "@/components/features/forms/CountryPicker";
import { COUNTRIES } from "@/content/countries";

/** Flag/dial-code picker plus the number input, sharing one underline (Field label is the caller's job). */
export function PhoneField({
  countryIso2,
  onCountryChange,
  placeholder = "12 345678",
  required = true,
  onChange,
}: {
  countryIso2: string;
  onCountryChange: (iso2: string) => void;
  placeholder?: string;
  required?: boolean;
  onChange?: (digits: string) => void;
}) {
  return (
    <div className="flex items-stretch border-b border-current/25">
      <CountryPicker name="phoneCountry" countries={COUNTRIES} value={countryIso2} onChange={onCountryChange} />
      <input
        type="tel"
        name="phone"
        autoComplete="tel"
        inputMode="numeric"
        required={required}
        placeholder={placeholder}
        onInput={(event) => {
          const digits = event.currentTarget.value.replace(/\D/g, "");
          event.currentTarget.value = digits;
          onChange?.(digits);
        }}
        className="h-12 w-full min-w-0 border-0 bg-transparent px-0 py-3 text-[15px] placeholder:text-current/40 focus:outline-none focus:ring-0"
      />
    </div>
  );
}
