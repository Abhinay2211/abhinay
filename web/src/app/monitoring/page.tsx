import Link from "next/link";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatWhen } from "@/lib/form";
import { listDeviceReadings, listMonitoringAlerts } from "@/lib/technical";

export default async function MonitoringPage() {
  const [readings, alerts] = await Promise.all([listDeviceReadings(), listMonitoringAlerts()]);
  return (
    <>
      <div className="page-header">
        <h1>Monitoring</h1>
        <div className="actions">
          <Link className="button" href="/readings/new">
            Record reading
          </Link>
          <Link className="button secondary" href="/alerts/new">
            Add alert
          </Link>
        </div>
      </div>
      <p className="sample-note">
        Rows marked <strong>Sample</strong> are seed records. Devices can also report readings through the device API.
      </p>
      <h2>Recent readings</h2>
      {readings.length === 0 ? (
        <p className="muted">No readings yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Metric</th>
              <th>Value</th>
              <th>Recorded</th>
            </tr>
          </thead>
          <tbody>
            {readings.map((reading) => (
              <tr key={reading.id}>
                <td>
                  <Link href={`/readings/${reading.id}`}>{reading.serial_number}</Link>
                  <SampleBadge show={reading.is_sample} />
                </td>
                <td>{reading.metric}</td>
                <td>{reading.value}</td>
                <td>{formatWhen(reading.recorded_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Alerts</h2>
      {alerts.length === 0 ? (
        <p className="muted">No monitoring alerts yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Device</th>
              <th>Message</th>
              <th>Status</th>
              <th>Raised</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id}>
                <td>
                  <Link href={`/alerts/${alert.id}`}>{alert.serial_number}</Link>
                  <SampleBadge show={alert.is_sample} />
                </td>
                <td>{alert.message}</td>
                <td>
                  <StatusBadge value={alert.status} />
                </td>
                <td>{formatWhen(alert.raised_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
