import { Formik, Form, Field } from "formik";

import { Box, useMediaQuery, useTheme } from "@mui/material";
import { Select, MenuItem, InputLabel, FormControl } from "@mui/material";
import { Button, Container, Grid, TextField, Typography } from "@mui/material";

import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { useLanguage } from "../../hooks/useLanguage";
import { useSearchStore } from "../../stores/useSearchStore";
import { initialValues, validationSchema } from "./formTools";

type Lang = "fa" | "en";
type Theme = "light" | "dark";

export default function LoginPage() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { setSearch } = useSearchStore();
  const { lang, setLang } = useLanguage();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const navigate = useNavigate();

  ////////////// Login Logo ////////////////
  const loginImages: Record<Theme, Record<Lang, string>> = {
    light: {
      fa: "/images/login-logo-light-fa.png",
      en: "/images/login-logo-light-en.png",
    },
    dark: {
      fa: "/images/login-logo-dark-fa.png",
      en: "/images/login-logo-dark-en.png",
    },
  };

  const currentLang: Lang = lang;
  const currentTheme: Theme = theme.palette.mode;
  const loginImage = loginImages[currentTheme][currentLang];

  return (
    <Container
      maxWidth="lg"
      sx={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <Grid
        container
        sx={{
          width: { xs: "100%", sm: "60%", md: 960 },
          height: { xs: "auto", md: 560 },
          marginTop: { xs: "20px", md: 0 },
          borderRadius: 3,
          overflow: "hidden",
          boxShadow: "-1px 1px 2px 1px rgba(0, 0, 0, 0.25)",
          backgroundColor:
            theme.palette.mode === "dark" ? "#292F45" : "#ffffff",
        }}
      >
        {/* Left side - form */}
        <Grid
          flexBasis={{ xs: "100%", md: "50%" }}
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            p: 4,
          }}
        >
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values) => {
              setSearch(values.name);
              navigate("/dashboard");
            }}
          >
            {({ errors, touched }) => (
              <Form
                style={{
                  width: "100%",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    height: { xs: "auto", md: "335px" },
                    justifyContent: { xs: "flex-start", md: "space-between" },
                    gap: 2,
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <Typography variant="h4" gutterBottom>
                      {t("login")}
                    </Typography>

                    <Field
                      fullWidth
                      name="name"
                      as={TextField}
                      margin="normal"
                      label={t("enter_name")}
                      error={touched.name && !!errors.name}
                      helperText={touched.name && errors.name}
                    />
                  </div>

                  <Button
                    fullWidth
                    type="submit"
                    color="primary"
                    variant="contained"
                    sx={{
                      mt: 2,
                      height: "42px",
                      fontSize: "15px",
                      padding: "8px 22px",
                    }}
                  >
                    {t("login_btn")}
                  </Button>
                </Box>
              </Form>
            )}
          </Formik>
        </Grid>

        {/* Right side - image */}
        <Grid
          sx={{
            width: { xs: "100%", md: "50%" },
            ml: { xs: lang === "fa" ? "30px" : 0, md: 0 },
          }}
        >
          <img
            src={loginImage}
            alt="Login-Logo"
            style={{
              objectFit: "cover",
              width: isMobile ? "90%" : "100%",
              height: isMobile ? "80%" : "100%",
            }}
          />
        </Grid>
      </Grid>

      {/* Language Dropdown */}
      <FormControl
        variant="standard"
        sx={{ mt: 4, minWidth: 220, paddingBottom: { xs: "24px", md: 0 } }}
      >
        <InputLabel id="change-language">
          {lang === "en" ? "Language" : "زبان"}
        </InputLabel>
        <Select
          labelId="change-language"
          label={lang === "en" ? "Language" : "زبان"}
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          sx={{ mt: 4, width: "100%" }}
        >
          <MenuItem value="en">English</MenuItem>
          <MenuItem value="fa">فارسی</MenuItem>
        </Select>
      </FormControl>
    </Container>
  );
}
