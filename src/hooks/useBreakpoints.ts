import { useMediaQuery, useTheme } from "@mui/material";

export function useBreakpoints() {
  const theme = useTheme();
  const isLg = useMediaQuery(theme.breakpoints.up("lg"));
  const isMd = useMediaQuery(theme.breakpoints.up("md"));
  const isSm = useMediaQuery(theme.breakpoints.up("sm"));
  return { isLg, isMd, isSm };
}
