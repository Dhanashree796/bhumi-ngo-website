export interface ContainerProps {
  size?: "sm" | "md" | "lg" | "xl" | "full";
  children: React.ReactNode;
}

const SIZE_CLASSES: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  full: "max-w-full",
};

export function Container({ size = "xl", children }: ContainerProps) {
  return (
    <div className={`mx-auto ${SIZE_CLASSES[size]} w-full`}>
      {children}
    </div>
  );
}

export default Container;
