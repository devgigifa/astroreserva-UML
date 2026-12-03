export const pad2 = (n) => String(n).padStart(2, "0");

export const formatDateTime = (d) =>
  `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;

export const formatPeriod = (p) =>
  `${formatDateTime(p.start)}-${pad2(p.end.getHours())}:${pad2(p.end.getMinutes())}`;

export const addHours = (date, hours) => new Date(date.getTime() + hours * 3600000);
