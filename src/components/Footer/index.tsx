import { useTranslation } from "react-i18next";
import { Box, Grid, Typography, useMediaQuery, useTheme } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";

import footerLogo from "../../assets/footer-logo.svg";
import { useFormattedDate } from "../../hooks/useFormattedDate";

export default function Footer() {
  const theme = useTheme();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { formattedDate, formattedTime } = useFormattedDate();
  const timeFormatted = formattedTime.split(" ")[0];

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        height: isMobile ? "200px" : "80px",
        display: "flex",
        alignItems: "center",
        // justifyContent: "space-between",
        zIndex: 1000,
        background:
          theme.palette.mode === "dark"
            ? "linear-gradient(135deg, #292F45, #3F4861, #151D32)"
            : "linear-gradient(135deg, #F3FAFE, #CCDDDD9E, #F3FAFE)",
      }}
    >
      <Grid
        container
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "28px 24px",
          direction: { xs: "column", sm: "row" },
        }}
      >
        <Grid
          container
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: { xs: "center", sm: "space-between" },
            direction: { xs: "column", sm: "row" },
          }}
          gap={1}
        >
          <img
            src={footerLogo}
            alt="footer-logo"
            style={{ width: "50px", height: "50px" }}
          />
          <Typography sx={{ fontSize: "12px", textAlign: { xs: "center" } }}>
            {t("footer_text")}
          </Typography>
        </Grid>

        <Grid
          container
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: { xs: "center", sm: "space-between" },
            direction: { xs: "column", sm: "row" },
            pt: { xs: 2, sm: 0 },
          }}
          gap={isMobile ? 2 : 5}
        >
          <Grid
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
            gap={1}
          >
            <EmailOutlinedIcon />
            <Typography sx={{ fontSize: "14px" }}>
              {t("contact_us")} : info@nadin.ir
            </Typography>
          </Grid>
          <Grid
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
            gap={1}
          >
            <CalendarMonthOutlinedIcon />
            <Typography sx={{ fontSize: "14px" }}>
              {timeFormatted} {formattedDate}
            </Typography>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
