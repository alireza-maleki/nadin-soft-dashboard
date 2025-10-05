import LocationPinIcon from "@mui/icons-material/LocationPin";
import {
  Typography,
  Grid,
  Skeleton,
  useTheme,
  useMediaQuery,
} from "@mui/material";

import { useTranslation } from "react-i18next";

import { WeatherIcons } from "./WeatherIcons";
import { useUIStore } from "../../stores/useUIStore";
import { useFormattedDate } from "../../hooks/useFormattedDate";
import type {
  WeatherType,
  WeatherResponse,
} from "../../typescript/WeatherType";

export default function WeatherCard({
  data,
  loading,
}: {
  data: WeatherResponse;
  loading: boolean;
}) {
  const theme = useTheme();
  const { lang } = useUIStore();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { formattedDate, formattedTime } = useFormattedDate(data?.dt);

  let dateParts;
  if (lang === "en") {
    const parts = formattedDate.split(" ");
    dateParts = `${parts[1]} ${parts[2]} ${parts[3]}`;
  }

  const weather = data?.weather[0]?.main.toLowerCase();
  const city = data?.name.toLowerCase();

  const date = new Date();
  const weekdayEn = date.toLocaleDateString("en-US", { weekday: "long" });
  const weekdayFa = date.toLocaleDateString("fa-IR", { weekday: "long" });

  const mainWeather = data?.weather[0].main as WeatherType;
  const iconSrc = WeatherIcons[mainWeather];

  return (
    <Grid
      sx={{
        height: 234,
        width: "100%",
        display: "flex",
        borderRadius: "24px",
        padding: "20px 24px",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        backgroundColor:
          theme.palette.mode === "dark"
            ? "#292F45"
            : theme.palette.surface[200],
      }}
    >
      {/* left flex */}
      <Grid>
        {loading ? (
          <>
            <Skeleton
              variant="rectangular"
              width={isMobile ? 90 : 120}
              height={isMobile ? 20 : 32}
              sx={{ mb: 1, borderRadius: 2 }}
            />
            <Skeleton
              variant="text"
              width={isMobile ? 80 : 100}
              height={isMobile ? 20 : 36}
            />
            <Skeleton
              variant="text"
              width={isMobile ? 110 : 160}
              height={isMobile ? 20 : 24}
            />
            <Skeleton
              variant="text"
              width={isMobile ? 90 : 120}
              height={isMobile ? 30 : 40}
              sx={{ mt: 1 }}
            />
            <Skeleton
              variant="text"
              width={isMobile ? 90 : 180}
              height={isMobile ? 15 : 20}
            />
          </>
        ) : (
          <>
            <Grid
              sx={{
                display: "flex",
                alignItems: "center",
                background: theme.palette.surface[300],
                borderRadius: 12,
                padding: { xs: "2px 0 0 2px", md: "6px 12px 6px 4px" },
                marginBottom: "8px",
              }}
              gap={1}
            >
              <LocationPinIcon style={{ color: theme.palette.surface[700] }} />
              <Typography
                sx={{
                  fontSize: { xs: "12px", sm: "16px" },
                  color: theme.palette.surface[700],
                }}
              >
                {t(city)}
              </Typography>
            </Grid>
            <Grid>
              <Typography sx={{ fontSize: { xs: "20px", sm: "32px" } }}>
                {lang === "en" ? weekdayEn : weekdayFa}
              </Typography>
            </Grid>
            <Grid
              sx={{
                display: "flex",
                alignItems: "center",
                flexDirection: lang === "en" ? "row" : "row-reverse",
              }}
              gap={2}
            >
              <Typography sx={{ fontSize: { xs: "10px", sm: "14px" } }}>
                {lang === "en" ? dateParts : formattedDate}
              </Typography>
              <Typography sx={{ fontSize: { xs: "10px", sm: "14px" } }}>
                {formattedTime}
              </Typography>
            </Grid>
            <Grid>
              <Typography
                sx={{
                  fontSize: { xs: "20px", sm: "40px" },
                  marginTop: "8px",
                  textAlign: "left",
                  direction: lang === "en" ? "ltr" : "rtl",
                }}
              >
                {Math.round(data?.main.temp)} ° C
              </Typography>
            </Grid>
            <Grid sx={{ display: "flex", alignItems: "center" }} gap={1}>
              <Typography sx={{ fontSize: { xs: "10px", sm: "14px" } }}>
                {lang === "en" ? "High" : "بیشینه"}:{" "}
                {Math.ceil(data?.main?.temp_max)}
              </Typography>
              <Typography sx={{ fontSize: { xs: "10px", sm: "14px" } }}>
                {lang === "en" ? "Low" : "کمینه"}:{" "}
                {Math.floor(data?.main?.temp_min)}
              </Typography>
            </Grid>
          </>
        )}
      </Grid>

      {/* right flex */}
      <Grid>
        {loading ? (
          <>
            <Skeleton
              variant="rectangular"
              width={isMobile ? 90 : 150}
              height={isMobile ? 80 : 110}
              sx={{ borderRadius: 2 }}
            />
            <Skeleton
              variant="text"
              width={isMobile ? 90 : 120}
              height={isMobile ? 26 : 32}
              sx={{ mt: 1 }}
            />
            <Skeleton
              variant="text"
              width={isMobile ? 100 : 160}
              height={isMobile ? 15 : 20}
            />
          </>
        ) : (
          <>
            <img
              src={iconSrc}
              alt={`weather-icon-${iconSrc}`}
              style={{
                width: isMobile ? "90px" : "150px",
                height: isMobile ? "80px" : "110px",
              }}
            />
            <Typography
              sx={{
                fontSize: { xs: "16px", sm: "32px" },
                textAlign: lang === "en" ? "right" : "left",
              }}
            >
              {t(weather)}
            </Typography>
            <Typography
              sx={{ fontSize: { xs: "12px", sm: "16px" }, textAlign: "right" }}
            >
              {lang === "en" && "Feels Like"}{" "}
              {Math.round(data?.main?.feels_like)}{" "}
              {lang === "fa" && "درجه احساس می شود"}
            </Typography>
          </>
        )}
      </Grid>
    </Grid>
  );
}
