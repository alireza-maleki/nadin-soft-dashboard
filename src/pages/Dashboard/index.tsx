import { useEffect, useState } from "react";
import { Grid, useMediaQuery, useTheme } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

import { useSearchStore } from "../../stores/useSearchStore";
import { getWeather, getForecast } from "../../services/dashboard";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BasicModal from "../../components/‌BasicModal";
import TempChart from "../../components/TempChart";
import WeatherCard from "../../components/WeatherCard";
import WeekForecast from "../../components/WeekForecast";

export default function Dashboard() {
  const theme = useTheme();
  const { search } = useSearchStore();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [modalOpen, setModalOpen] = useState(false);

  const { data, isPending, isError, error } = useQuery({
    queryKey: ["weather", search],
    queryFn: () => getWeather(search || ""),
  });

  useEffect(() => {
    if (isError) {
      setModalOpen(true);
    }
  }, [isError, error]);

  const { data: fcData, isPending: fcLoading } = useQuery({
    queryKey: ["forecast", data?.coord?.lat, data?.coord?.lon],
    queryFn: () => getForecast(data?.coord?.lat, data?.coord?.lon),
    enabled: !!data,
  });

  return (
    <>
      <Navbar />
      <Grid
        container
        spacing={4}
        sx={{
          height: isMobile
            ? "calc(100dvh - 38px - 150px)"
            : "calc(100dvh - 20px - 60px)",
          overflowY: "auto",
          padding: { xs: "100px 12px 28px 12px", sm: "100px 24px 28px 24px" },
        }}
      >
        <Grid size={{ xs: 12, lg: 5 }}>
          <WeatherCard data={data} loading={isPending} />
        </Grid>

        <Grid size={{ xs: 12, lg: 7 }}>
          <TempChart />
        </Grid>

        <Grid>
          <WeekForecast data={fcData} loading={fcLoading || isPending} />
        </Grid>
      </Grid>
      <Footer />

      <BasicModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
