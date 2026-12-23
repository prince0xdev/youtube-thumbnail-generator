import { Button as Base, Spinner } from "@heroui/react";
import { useState, type ComponentProps, type ReactNode } from "react";

type Props = Omit<ComponentProps<typeof Base>, "children" | "onPress"> & {
  icon?: ReactNode;
  children?: ReactNode;
  /** When it gives a promise, the button shows a loader until the end. */
  onPress?: () => unknown;
};

/** The button of the whole site. While it waits, a loader takes the place of its icon. */
export function Button({ icon, children, onPress, isPending, ...props }: Props) {
  const [isWaiting, setWaiting] = useState(false);
  const isBusy = isPending || isWaiting;
  const press = () => {
    const result = onPress?.();
    if (!(result instanceof Promise)) return;
    setWaiting(true);
    const end = () => setWaiting(false);
    result.then(end, end);
  };
  return (
    <Base {...props} isPending={isBusy} onPress={press}>
      {isBusy ? <Spinner size="sm" color="current" /> : icon}
      {children}
    </Base>
  );
}
