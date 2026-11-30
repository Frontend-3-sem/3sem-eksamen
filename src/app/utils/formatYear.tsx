function formatYear(yearString: string): string {
  const date = new Date(yearString);

  return date
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour12: false,
      timeZone: "Europe/Copenhagen",
    })
    .replace(":", ".");
}

export default formatYear;
