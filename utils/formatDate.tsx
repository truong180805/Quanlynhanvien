const dateFormatter = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "Asia/Ho_Chi_Minh",
});

export function formatDate(date: Date): string {
  if (Number.isNaN(date.getTime())) return "—";
  return dateFormatter.format(date);
}