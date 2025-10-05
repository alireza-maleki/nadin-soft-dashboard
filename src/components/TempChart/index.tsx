import { useTranslation } from "react-i18next";
import { Card, Typography, useTheme } from "@mui/material";
import { LineChart } from "@mui/x-charts/LineChart";
import { useLanguage } from "../../hooks/useLanguage";

const margin = { right: 44 };

const monthlyData = [10, 15, 28, 18, 23, 19, 8, 18, 25, 20, 7, 12];

export default function MonthlyLineChart() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { lang } = useLanguage();

  const xAxis =
    lang === "fa"
      ? [
          "فروردین",
          "اردیبهشت",
          "خرداد",
          "تیر",
          "مرداد",
          "شهریور",
          "مهر",
          "آبان",
          "آذر",
          "دی",
          "بهمن",
          "اسفند",
        ]
      : [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];

  return (
    <Card
      sx={{
        width: "100%",
        height: "234px",
        borderRadius: "24px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        backgroundColor:
          theme.palette.mode === "dark"
            ? "#292F45"
            : theme.palette.surface[200],
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontSize: { xs: "12px", sm: "18px" },
          pl: 3,
          pt: 1,
          fontWeight: 700,
        }}
      >
        {t("temp_chart")}
      </Typography>
      <LineChart
        series={[
          {
            data: monthlyData,
            showMark: false,
          },
        ]}
        xAxis={[{ scaleType: "point", data: xAxis }]}
        yAxis={[
          {
            width: 50,
            valueFormatter: (val: number) => `${val}°C`,
          },
        ]}
        margin={margin}
        height={215}
        grid={{ horizontal: true }}
      />
    </Card>
  );
}
