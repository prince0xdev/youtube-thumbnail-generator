import { ToggleButton, ToggleButtonGroup } from "@heroui/react";
import type { ReactNode } from "react";

type Props<T extends string> = {
  label: string;
  isLabelHidden?: boolean;
  value: T;
  options: { id: T; label: ReactNode; isDisabled?: boolean }[];
  onChange: (value: T) => void;
};

/** One answer among a few, always one chosen. */
export function Choice<T extends string>({ label, isLabelHidden, value, options, onChange }: Props<T>) {
  return (
    <div className="grid gap-2">
      {!isLabelHidden && <span className="text-sm font-medium">{label}</span>}
      <ToggleButtonGroup
        fullWidth
        aria-label={label}
        selectionMode="single"
        disallowEmptySelection
        selectedKeys={[value]}
        onSelectionChange={(keys) => onChange([...keys][0] as T)}
      >
        {options.map((option) => (
          <ToggleButton key={option.id} id={option.id} isDisabled={option.isDisabled} className="px-2">
            {option.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </div>
  );
}
