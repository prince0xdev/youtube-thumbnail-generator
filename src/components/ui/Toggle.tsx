import { Switch } from "@heroui/react";

type Props = { label: string; isOn: boolean; onChange: (isOn: boolean) => void };

export const Toggle = ({ label, isOn, onChange }: Props) => (
  <Switch isSelected={isOn} onChange={onChange} className="w-full">
    <Switch.Content className="w-full justify-between text-sm">
      {label}
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
    </Switch.Content>
  </Switch>
);
