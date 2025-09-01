import "./Button.css";
import { Button, type SxProps, type Theme } from "@mui/material";

type ButtonProps = {
  className: string;
  variant: "text" | "outlined" | "contained";
  color:
    | "primary"
    | "secondary"
    | "inherit"
    | "success"
    | "error"
    | "info"
    | "warning";
  sx?: SxProps<Theme>;
  startIcon?: React.ReactNode;
  children: React.ReactNode;
  onEvent?: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

export default function ButtonInput({
  className,
  variant,
  color,
  sx,
  startIcon,
  children,
  onEvent,
}: ButtonProps) {
  return (
    <Button
      className={className}
      variant={variant}
      color={color}
      sx={sx ?? {}}
      startIcon={startIcon ?? null}
      onClick={onEvent ?? undefined} 
    >
      {children}
    </Button>
  );
}
