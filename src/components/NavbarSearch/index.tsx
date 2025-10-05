import Box from "@mui/material/Box";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";

import { useTranslation } from "react-i18next";

import { cities } from "./constant";
import { useLanguage } from "../../hooks/useLanguage";
import { useSearchStore } from "../../stores/useSearchStore";

export default function BasicSelect() {
  const { t } = useTranslation();
  const { lang } = useLanguage();
  const { search, setSearch } = useSearchStore();

  const handleChange = (event: any) => {
    // set search value to zustand
    setSearch(event.target.value);
  };

  return (
    <Box sx={{ width: "295px", height: "50px" }}>
      <FormControl fullWidth>
        <InputLabel sx={{ marginTop: "5px" }} id="search">
          {t("search")}
        </InputLabel>
        <Select
          id="search"
          labelId="search"
          label={t("search")}
          value={search || ""}
          onChange={handleChange}
          sx={{
            height: "40px",
            marginTop: "5px",
          }}
        >
          {cities.map((i: any) => (
            <MenuItem key={i.id} value={i.name_en}>
              {lang === "en" ? i.name_en : i.name_fa}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}
