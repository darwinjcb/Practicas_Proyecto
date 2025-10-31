import { useMemo, useState } from "react";

/** Utilidad: formatea fecha a UTC para .ics: YYYYMMDDTHHMMSSZ */
function toICS(date) {
  const pad = (n) => String(n).padStart(2, "0");
  const y = date.getUTCFullYear();
  const m = pad(date.getUTCMonth() + 1);
  const d = pad(date.getUTCDate());
  const hh = pad(date.getUTCHours());
  const mm = pad(date.getUTCMinutes());
  const ss = pad(date.getUTCSeconds());
  return `${y}${m}${d}T${hh}${mm}${ss}Z`;
}

/** Escapa texto según iCalendar (comas, punto y coma, barra invertida, saltos de línea) */
function icsEscape(s) {
  return String(s)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/[,;]/g, (m) => "\\" + m);
}

function makeUID() {
  return `${Date.now()}@proyecto-practicas.local`;
}

function generateICS({
  start,
  end,
  title = "Cita de optometría",
  description = "Veoptics — Recepción de citas",
  location = "Veoptics",
}) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//proyecto-practicas//veoptics//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${makeUID()}`,
    `DTSTAMP:${toICS(new Date())}`,
    `DTSTART:${toICS(start)}`,
    `DTEND:${toICS(end)}`,
    `SUMMARY:${icsEscape(title)}`,
    `DESCRIPTION:${icsEscape(description)}`,
    `LOCATION:${icsEscape(location)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  return ics;
}

/** Genera slots cada stepMinutes dentro de [startHour, endHour) para una fecha dada */
function generateSlots(
  date,
  { startHour = 9, endHour = 18, stepMinutes = 30 } = {}
) {
  const slots = [];
  const base = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    startHour,
    0,
    0
  );
  const end = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    endHour,
    0,
    0
  );
  for (
    let d = new Date(base);
    d < end;
    d = new Date(d.getTime() + stepMinutes * 60 * 1000)
  ) {
    slots.push(new Date(d));
  }
  return slots;
}

/** Formatea Date -> 'yyyy-mm-dd' para <input type="date" /> */
function toDateInputValue(d) {
  const pad = (n) => String(n).padStart(2, "0");
  const y = d.getFullYear();
  const m = pad(d.getMonth() + 1);
  const day = pad(d.getDate());
  return `${y}-${m}-${day}`;
}

export default function Booking({
  startHour = 9,
  endHour = 18,
  stepMinutes = 30,
  durMinutes = 30,
  tzLabel = "America/Guayaquil",
}) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [date, setDate] = useState(today);
  const [selected, setSelected] = useState(null); // Date | null
  const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'

  const slots = useMemo(
    () => generateSlots(date, { startHour, endHour, stepMinutes }),
    [date, startHour, endHour, stepMinutes]
  );

  function onChangeDate(e) {
    const v = e.target.value; // yyyy-mm-dd
    const [y, m, d] = v.split("-").map(Number);
    setDate(new Date(y, m - 1, d));
    setSelected(null);
  }

  function labelSlot(d) {
    // Mostrar hora en la zona horaria indicada
    return d.toLocaleTimeString("es-EC", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: tzLabel,
    });
  }

  function onDownloadICS() {
    if (!selected) return;
    setStatus("loading");

    let url;
    try {
      const start = new Date(selected);
      const end = new Date(selected.getTime() + durMinutes * 60 * 1000);
      const ics = generateICS({ start, end });

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `cita-${toICS(start)}.ics`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      if (url) URL.revokeObjectURL(url);
    }
  }

  // UI mínima para probar el flujo
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 480 }}>
      <h2>Reserva de cita</h2>

      <label>
        Fecha:&nbsp;
        <input
          type="date"
          value={toDateInputValue(date)}
          onChange={onChangeDate}
        />
      </label>

      <div style={{ marginTop: 12 }}>
        <strong>Horarios disponibles</strong>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 8,
            marginTop: 8,
          }}
        >
          {slots.map((s) => {
            const isSelected = selected && s.getTime() === selected.getTime();
            return (
              <button
                key={s.getTime()}
                onClick={() => setSelected(s)}
                style={{
                  padding: "8px 10px",
                  borderRadius: 8,
                  border: isSelected ? "2px solid #2563eb" : "1px solid #ddd",
                  background: isSelected ? "#e0eaff" : "white",
                  cursor: "pointer",
                }}
              >
                {labelSlot(s)}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <button
          onClick={onDownloadICS}
          disabled={!selected || status === "loading"}
          style={{
            padding: "10px 14px",
            borderRadius: 8,
            border: "none",
            background: "#2563eb",
            color: "white",
            cursor: !selected || status === "loading" ? "not-allowed" : "pointer",
            opacity: !selected || status === "loading" ? 0.7 : 1,
          }}
        >
          {status === "loading" ? "Generando..." : "Descargar .ics"}
        </button>
        {status === "success" && (
          <span style={{ marginLeft: 8 }}>Archivo generado ✅</span>
        )}
        {status === "error" && (
          <span style={{ marginLeft: 8, color: "tomato" }}>
            Ocurrió un error al generar el archivo
          </span>
        )}
      </div>
    </div>
  );
}
