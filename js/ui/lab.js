import {
  config, Researcher, Visitor, Reflector, Refractor, CelestialObject, ObjectType, Period, Booking, BookingType,
  BookingService, BookingController, InMemoryBookingRepository, WeatherAdapter, ExternalWeatherApi, CatalogFacade,
  EmailNotifier, PushNotifier, NextFreeSlot, BestVisibility, formatPeriod,
} from "../index.js";
import { escapeHtml } from "./highlight.js";
import { sequenceFigure } from "./sequence-diagram.js";

const value = (id) => document.getElementById(id).value;
const checked = (id) => document.getElementById(id).checked;

// Builds one full booking scenario from the form and shows the result and the generated sequence diagram.
function simulate() {
  const requester = value("sim-user") === "visitor"
    ? new Visitor("Carla Dias", "carla@exemplo.org")
    : new Researcher("Ana Souza", "ana@exemplo.org");
  const telescope = value("sim-telescope") === "reflector" ? new Reflector("Newton 200mm", 200) : new Refractor("Refractor 90mm", 90);
  const targets = {
    m45: new CelestialObject("Plêiades (M45)", ObjectType.CLUSTER),
    saturn: new CelestialObject("Saturno", ObjectType.PLANET),
    xyz: new CelestialObject("Objeto Xyz", ObjectType.STAR),
  };
  const target = targets[value("sim-target")];
  const period = value("sim-slot") === "night"
    ? new Period(new Date(2026, 10, 14, 21, 0), new Date(2026, 10, 14, 23, 0))
    : new Period(new Date(2026, 10, 14, 12, 0), new Date(2026, 10, 14, 14, 0));
  const type = value("sim-type") === "public" ? BookingType.PUBLIC_SESSION : BookingType.RESEARCH;

  const repository = new InMemoryBookingRepository();
  const service = new BookingService(
    repository,
    new WeatherAdapter(new ExternalWeatherApi(value("sim-weather") === "bad" ? 85 : 20)),
    new CatalogFacade(),
    [new EmailNotifier(), new PushNotifier()],
    value("sim-strategy") === "next" ? new NextFreeSlot() : new BestVisibility(),
  );
  const controller = new BookingController(service);

  const lines = [];
  config.sink = (t) => lines.push(String(t));
  if (checked("sim-maintenance")) telescope.startMaintenance();
  if (checked("sim-busy")) {
    const other = new Booking(new Researcher("Bruno Lima", "bruno@exemplo.org"), telescope, period, targets.m45, BookingType.RESEARCH);
    other.confirm();
    repository.save(other);
  }

  const result = controller.requestBooking(requester, telescope, period, target, type);
  let html = `<span class="badge ${result.confirmed ? "ok" : "bad"}">${result.confirmed ? "Confirmada" : "Recusada"}</span><div class="text">`;
  html += result.confirmed
    ? `Reserva de ${escapeHtml(telescope.model)} em ${formatPeriod(period)}. Observação: ${escapeHtml(result.booking.observation.status)}.`
    : escapeHtml(result.reason);
  if (result.suggestions.length) html += `<br>Horários sugeridos: ${result.suggestions.map(formatPeriod).join(", ")}.`;
  if (result.weatherAlert) html += `<br>Alerta de clima: ${escapeHtml(result.weatherAlert)}.`;
  html += "</div>";

  document.getElementById("sim-result").innerHTML = html;
  document.getElementById("sim-output").textContent = lines.length ? "Notificações enviadas:\n" + lines.join("\n") : "Nenhuma notificação enviada.";
  document.getElementById("sim-figs").innerHTML = sequenceFigure(service.trace, "Diagrama de sequência deste cenário, gerado pela execução");
}

export function initLab() {
  document.getElementById("lab-run").addEventListener("click", simulate);
  document.getElementById("lab").addEventListener("change", simulate);
  simulate();
}
