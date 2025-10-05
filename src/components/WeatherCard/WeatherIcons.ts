import RainIcon from "../../assets/weather/rain.svg";
import SunnyIcon from "../../assets/weather/sunny.svg";
import ThunderIcon from "../../assets/weather/thunder.svg";
import PartlyCloudyIcon from "../../assets/weather/partly_cloudy.svg";

import { WeatherType } from "../../typescript/WeatherType";

export const WeatherIcons: Record<WeatherType, string> = {
  [WeatherType.SUNNY]: SunnyIcon,
  [WeatherType.THUNDER]: ThunderIcon,
  [WeatherType.RAIN]: RainIcon,
  [WeatherType.PARTLY_CLOUDY]: PartlyCloudyIcon,
  [WeatherType.HAZE]: ThunderIcon,
  [WeatherType.STORM]: ThunderIcon,
  [WeatherType.HOT]: SunnyIcon,
};
