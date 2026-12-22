interface FilterGroupProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (values: string[]) => void;
}

export function FilterGroup({
  label,
  options,
  selected,
  onChange,
}: FilterGroupProps) {
  return (
    <fieldset className="grid grid-cols-2 gap-x-2 gap-y-1">
      <legend className="mb-2 font-semibold">{label}</legend>
      {options.map((option) => (
        <label
          key={option}
          className="flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-2 hover:bg-muted has-checked:bg-secondary has-checked:text-secondary-foreground"
        >
          <input
            type="checkbox"
            className="size-4 shrink-0 cursor-pointer accent-primary"
            checked={selected.includes(option)}
            onChange={(event) =>
              onChange(
                event.target.checked
                  ? [...selected, option]
                  : selected.filter((value) => value !== option),
              )
            }
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}
