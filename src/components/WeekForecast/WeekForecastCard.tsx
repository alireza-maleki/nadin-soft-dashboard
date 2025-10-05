import { useEffect } from "react";
import { Grid, useMediaQuery, useTheme } from "@mui/system";
import { Skeleton, Typography } from "@mui/material";

import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";

import lineDark from "../../assets/line-dark.svg";
import lineLight from "../../assets/line-light.svg";

import { useUIStore } from "../../stores/useUIStore";
import { WeatherIcons } from "../WeatherCard/WeatherIcons";
import type {
  WeatherType,
  ForecastResponse,
} from "../../typescript/WeatherType";

import { useLanguage } from "../../hooks/useLanguage";

export default function WeekForecastCard({
  data,
  loading,
}: {
  data: ForecastResponse;
  loading: boolean;
}) {
  const theme = useTheme();
  const { lang } = useLanguage();
  const { isDark } = useUIStore();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    loop: false,
    rtl: lang === "en" ? false : true,
    slides: {
      perView: 4.5,
      spacing: 16,
    },
    breakpoints: {
      "(min-width: 300px)": {
        slides: { perView: 2.5 },
      },
      "(min-width: 400px)": {
        slides: { perView: 3.5 },
      },
      "(min-width: 600px)": {
        slides: { perView: 4.5 },
      },
      "(min-width: 800px)": {
        slides: { perView: 6.5 },
      },
      "(min-width: 1100px)": {
        slides: { perView: 8.5 },
      },
      "(min-width: 1300px)": {
        slides: { perView: 10.5 },
      },
      "(min-width: 1500px)": {
        slides: { perView: 12.5 },
      },
      "(min-width: 1700px)": {
        slides: { perView: 14.5 },
      },
    },
  });

  // update Keen-Slider UI
  useEffect(() => {
    if (instanceRef.current) {
      instanceRef.current.update();
    }
  }, [data, instanceRef]);

  return (
    <div ref={sliderRef} className="keen-slider" style={{ gap: "10px" }}>
      {loading
        ? Array.from({ length: 11 }).map((_, idx) => (
            <div key={idx} className="keen-slider__slide">
              <Grid
                sx={{
                  width: isMobile ? 90 : 104,
                  height: isMobile ? 230 : 266,
                  background: "#3F4861",
                  borderRadius: "24px",
                  padding: "44px 16px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "#3F4861"
                      : theme.palette.surface[300],
                }}
              >
                <Grid
                  gap={1}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <Skeleton
                    variant="text"
                    width={50}
                    height={20}
                    sx={{
                      bgcolor:
                        theme.palette.mode === "dark" ? "grey.700" : "gray.100",
                    }}
                  />
                  <Skeleton
                    variant="rectangular"
                    width={40}
                    height={2}
                    sx={{
                      bgcolor:
                        theme.palette.mode === "dark" ? "grey.700" : "gray.100",
                    }}
                  />
                </Grid>
                <Skeleton
                  variant="circular"
                  width={60}
                  height={60}
                  sx={{
                    bgcolor:
                      theme.palette.mode === "dark" ? "grey.700" : "gray.100",
                  }}
                />
                <Skeleton
                  variant="text"
                  width={40}
                  height={20}
                  sx={{
                    bgcolor:
                      theme.palette.mode === "dark" ? "grey.700" : "gray.100",
                  }}
                />
              </Grid>
            </div>
          ))
        : data?.list.map((i: any) => {
            const mainWeather = i.weather[0].main as WeatherType;
            const iconSrc = WeatherIcons[mainWeather];

            const date = new Date(i.dt * 1000);
            const dayFA = date.toLocaleDateString("fa-IR", { weekday: "long" });
            const dayEn = date.toLocaleDateString("en-US", {
              weekday: "short",
            });

            return (
              <div key={i.dt} className="keen-slider__slide">
                <Grid
                  sx={{
                    width: isMobile ? 90 : 104,
                    height: isMobile ? 230 : 266,
                    background: "#3F4861",
                    borderRadius: "24px",
                    padding: "44px 16px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor:
                      theme.palette.mode === "dark"
                        ? "#3F4861"
                        : theme.palette.surface[300],
                  }}
                >
                  <Grid
                    gap={1}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Typography sx={{ fontSize: { xs: "12px", sm: "14px" } }}>
                      {lang === "en" ? dayEn : dayFA}
                    </Typography>
                    <img
                      src={isDark === true ? lineDark : lineLight}
                      alt="line"
                    />
                  </Grid>
                  <img
                    style={{
                      width: isMobile ? 55 : 65,
                      height: isMobile ? 55 : 65,
                    }}
                    src={iconSrc}
                    alt="card-icon"
                  />
                  <Typography
                    sx={{
                      direction: lang === "fa" ? "rtl" : null,
                      fontSize: { xs: "12px", sm: "16px" },
                    }}
                  >
                    {Math.round(i.main?.temp)} ° C
                  </Typography>
                </Grid>
              </div>
            );
          })}
    </div>
  );
}
