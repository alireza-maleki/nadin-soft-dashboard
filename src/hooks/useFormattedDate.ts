import { useLanguage } from "../hooks/useLanguage";

export function useFormattedDate(dt?: number) {
  const { lang } = useLanguage();

  const localTime = typeof dt === "number" ? dt * 1000 : Date.now();

  const date = new Date(localTime);

  if (isNaN(date.getTime())) {
    return { formattedDate: "", formattedTime: "" };
  }

  if (lang === "fa") {
    const dateFa = new Intl.DateTimeFormat("fa-IR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);

    const parts = dateFa.split(" ");
    const formattedDate = `${parts[3]} ${parts[2]} ${parts[1]} ${parts[0]}`;

    const formattedTime = new Intl.DateTimeFormat("fa-IR", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(date);

    return { formattedDate, formattedTime };
  }

  const formattedDate = date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const formattedTime = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  return { formattedDate, formattedTime };
}
