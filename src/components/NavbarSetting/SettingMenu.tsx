import React, { useState } from "react";
import {
  IconButton,
  Menu,
  MenuItem,
  Divider,
  ToggleButton,
  ToggleButtonGroup,
  Box,
  Typography,
  useTheme,
} from "@mui/material";
import SettingsOutlinedIcon from "@mui/icons-material/Settings";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLanguage } from "../../hooks/useLanguage";
import { useUIStore } from "../../stores/useUIStore";
import { useSearchStore } from "../../stores/useSearchStore";

export default function SettingMenu() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { setSearch } = useSearchStore();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const { lang, setLang } = useLanguage();
  const isDark = useUIStore((s) => s.isDark);
  const toggleDark = useUIStore((s) => s.toggleDark);

  const handleLangChange = (
    _: React.MouseEvent<HTMLElement>,
    newLang: string | null
  ) => {
    if (newLang !== null) {
      setLang(newLang as "fa" | "en");
      setAnchorEl(null);
    }
  };

  const handleModeChange = (
    _: React.MouseEvent<HTMLElement>,
    newMode: string | null
  ) => {
    if (newMode !== null) {
      if ((newMode === "dark") !== isDark) {
        toggleDark();
      }
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleExit = () => {
    setSearch(null);
    setAnchorEl(null);
    navigate("/login", { replace: true });
  };

  return (
    <>
      <IconButton
        onClick={handleClick}
        sx={{
          color: open ? theme.palette.primary[500] : "#BBC1C4",
          border: "1px solid",
          borderColor: open ? theme.palette.primary[500] : "#BBC1C4",
          borderRadius: 2,
          backgroundColor: open
            ? theme.palette.primary[100]
            : theme.palette.surface[50],
          "&:hover": {
            color: theme.palette.primary[500],
            borderColor: theme.palette.primary[500],
            backgroundColor: theme.palette.primary[100],
          },
        }}
      >
        <SettingsOutlinedIcon />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{
          sx: {
            width: 220,
            borderRadius: 2,
          },
        }}
      >
        {/* Mode */}
        <Box sx={{ px: 2, py: 1 }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            {t("mode")}
          </Typography>
          <ToggleButtonGroup
            fullWidth
            value={isDark ? "dark" : "light"}
            exclusive
            onChange={handleModeChange}
            size="small"
          >
            <ToggleButton
              fullWidth
              value="light"
              sx={{
                textTransform: "none",
                gap: 1,
                "&.Mui-selected": {
                  color: theme.palette.primary[500],
                  border: `1px solid ${theme.palette.primary[500]}`,
                  backgroundColor: "#E6F7FD",
                },
              }}
            >
              <LightModeIcon fontSize="small" /> {t("light")}
            </ToggleButton>
            <ToggleButton
              fullWidth
              value="dark"
              sx={{
                textTransform: "none",
                gap: 1,
                "&.Mui-selected": {
                  color: theme.palette.primary[500],
                  border: `1px solid ${theme.palette.primary[500]}`,
                  backgroundColor: "#E6F7FD",
                },
              }}
            >
              <DarkModeIcon fontSize="small" /> {t("dark")}
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Divider sx={{ width: "80%", mx: "auto" }} />

        {/* Language */}
        <Box sx={{ px: 2, py: 1 }}>
          <Typography variant="subtitle2" sx={{ mb: 1 }}>
            {t("language")}
          </Typography>
          <ToggleButtonGroup
            fullWidth
            value={lang}
            exclusive
            onChange={handleLangChange}
            size="small"
          >
            <ToggleButton
              fullWidth
              value="fa"
              sx={{
                textTransform: "none",
                "&.Mui-selected": {
                  color: theme.palette.primary[500],
                  border: `1px solid ${theme.palette.primary[500]}`,
                  backgroundColor: "#E6F7FD",
                },
              }}
            >
              FA
            </ToggleButton>
            <ToggleButton
              fullWidth
              value="en"
              sx={{
                textTransform: "none",
                "&.Mui-selected": {
                  color: theme.palette.primary[500],
                  border: `1px solid ${theme.palette.primary[500]}`,
                  backgroundColor: "#E6F7FD",
                },
              }}
            >
              EN
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Divider sx={{ width: "80%", mx: "auto" }} />

        {/* Exit */}
        <MenuItem onClick={handleExit} sx={{ width: "80%", mx: "auto" }}>
          <ExitToAppIcon fontSize="small" sx={{ mr: 1 }} />
          {t("exit")}
        </MenuItem>
      </Menu>
    </>
  );
}
