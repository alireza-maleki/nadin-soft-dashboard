import { useTranslation } from "react-i18next";
import { Grid, Typography, useMediaQuery, useTheme } from "@mui/material";

import WeekForecastCard from "./WeekForecastCard";

import type { ForecastResponse } from "../../typescript/WeatherType";

export default function WeekForecast({
  data,
  loading,
}: {
  data: ForecastResponse;
  loading: boolean;
}) {
  const theme = useTheme();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Grid
      sx={{
        height: isMobile ? 330 : 381,
        width: "100%",
        display: "flex",
        padding: "20px 24px",
        borderRadius: "24px",
        flexDirection: "column",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        backgroundColor:
          theme.palette.mode === "dark"
            ? "#292F45"
            : theme.palette.surface[200],
      }}
      gap={4}
    >
      <Typography variant="h2" sx={{ fontSize: { xs: "16px", sm: "24px" } }}>
        {t("forecast")}
      </Typography>
      <WeekForecastCard data={data} loading={loading} />
    </Grid>
  );
}
