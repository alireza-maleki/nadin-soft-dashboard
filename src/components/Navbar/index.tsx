import {
  AppBar,
  Box,
  Typography,
  Grid,
  useTheme,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Stack,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import NavbarSearch from "../NavbarSearch";
import NavbarSetting from "../NavbarSetting";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useUIStore } from "../../stores/useUIStore";

export default function Navbar() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { isDark } = useUIStore();

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = () => setDrawerOpen(!drawerOpen);

  return (
    <Box>
      <AppBar
        position="fixed"
        sx={{
          borderRadius: 0,
          padding: { xs: "8px 12px", md: "12px 24px" },
          backgroundColor:
            theme.palette.mode === "dark" ? "#151D32" : "#F3FAFE",
        }}
      >
        <Grid container alignItems="center" justifyContent="space-between">
          {/* Left side */}
          <Stack direction="row" alignItems="center" spacing={1}>
            <img
              alt="app-logo"
              src="/images/app-logo.png"
              style={{
                objectFit: "cover",
                width: isMobile ? 40 : 56,
                height: isMobile ? 40 : 56,
              }}
            />
            {isMobile && <NavbarSetting />}
            {!isMobile && (
              <Typography variant="h6" sx={{ fontSize: "12px" }}>
                {t("navbarTitle")}
              </Typography>
            )}
          </Stack>

          {/* Right side */}
          {isMobile ? (
            <IconButton
              onClick={toggleDrawer}
              color={isDark ? "inherit" : "secondary"}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Stack direction="row" alignItems="center" spacing={2}>
              <NavbarSearch />
              <NavbarSetting />
            </Stack>
          )}
        </Grid>
      </AppBar>

      {/* Drawer برای موبایل */}
      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer}>
        <Box
          role="presentation"
          onClick={toggleDrawer}
          sx={{ width: 300, p: 1, height: "100%" }}
        >
          <List
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <ListItem>
              <NavbarSearch />
            </ListItem>
            <ListItem>
              <ListItemText primary={t("navbarTitle")} />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </Box>
  );
}
