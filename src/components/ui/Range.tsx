import { Label, Slider } from "@heroui/react";

type Props = {
  label: string;
  value: number;
  min?: number;
  max: number;
  unit?: string;
  isDisabled?: boolean;
  onChange: (value: number) => void;
};

export const Range = ({ label, value, min = 0, max, unit = "", isDisabled, onChange }: Props) => (
  <Slider isDisabled={isDisabled} value={value} minValue={min} maxValue={max} onChange={(next) => onChange(Number(next))}>
    <Label>{label}</Label>
    <Slider.Output className="text-muted">{`${value}${unit}`}</Slider.Output>
    <Slider.Track>
      <Slider.Fill />
      <Slider.Thumb />
    </Slider.Track>
  </Slider>
);
