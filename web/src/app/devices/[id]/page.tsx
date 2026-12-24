import Link from "next/link";
import { notFound } from "next/navigation";
import { SampleBadge } from "@/components/SampleBadge";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate, formatMoney, formatWhen } from "@/lib/form";
import { getDevice, listIncidentsForDevice } from "@/lib/records";
import { listComponentsForDevice, listCostsForRelated } from "@/lib/commercial";
import {
  getCurrentFirmware,
  getLatestConfiguration,
  listAlertsForDevice,
  listReadingsForDevice,
} from "@/lib/technical";
import {
  listAmcForDevice,
  listComplaintsForDevice,
  listMaintenanceForDevice,
  listSiteVisitsForDevice,
  listWarrantiesForDevice,
} from "@/lib/service";

export default async function DeviceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const device = await getDevice(id);
  if (!device) notFound();
  const [incidents, maintenance, visits, complaints, warranties, amc, components, costs, firmware, configuration, readings, alerts] =
    await Promise.all([
      listIncidentsForDevice(id),
      listMaintenanceForDevice(id),
      listSiteVisitsForDevice(id),
      listComplaintsForDevice(id),
      listWarrantiesForDevice(id),
      listAmcForDevice(id),
      listComponentsForDevice(id),
      listCostsForRelated("device", id),
      getCurrentFirmware(id),
      getLatestConfiguration(id),
      listReadingsForDevice(id),
      listAlertsForDevice(id),
    ]);

  return (
    <>
      <div className="page-header">
        <h1>
          {device.serial_number}
          <SampleBadge show={device.is_sample} />
        </h1>
      </div>
      <div className="actions">
        <Link className="button" href={`/devices/${device.id}/edit`}>
          Edit
        </Link>
        <Link className="button secondary" href="/devices">
          Back to list
        </Link>
      </div>
      <div className="detail">
        <div>
          <span className="muted">Product</span>
          <Link href={`/products/${device.product_id}`}>
            {device.product_name} ({device.model_code})
          </Link>
        </div>
        <div>
          <span className="muted">Status</span>
          <StatusBadge value={device.status} />
        </div>
        <div>
          <span className="muted">Customer</span>
          {device.customer_id ? (
            <Link href={`/customers/${device.customer_id}`}>{device.customer_name}</Link>
          ) : (
            <span>—</span>
          )}
        </div>
        <div>
          <span className="muted">Site</span>
          {device.site_id ? <Link href={`/sites/${device.site_id}`}>{device.site_name}</Link> : <span>—</span>}
        </div>
        <div>
          <span className="muted">Firmware</span>
          {firmware ? (
            <Link href={`/deployments/${firmware.id}`}>
              {firmware.version}
              <SampleBadge show={firmware.is_sample} />
            </Link>
          ) : (
            <span>—</span>
          )}
        </div>
        <div>
          <span className="muted">Configuration</span>
          {configuration ? (
            <Link href={`/configurations/${configuration.id}`}>
              {formatWhen(configuration.recorded_at)}
              <SampleBadge show={configuration.is_sample} />
            </Link>
          ) : (
            <span>—</span>
          )}
        </div>
      </div>
      {configuration ? <pre className="config-preview">{configuration.config_json}</pre> : null}
      <h2>Incidents</h2>
      {incidents.length === 0 ? (
        <p className="muted">No incidents for this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Reported</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map((incident) => (
              <tr key={incident.id}>
                <td>
                  <Link href={`/incidents/${incident.id}`}>{incident.title}</Link>
                  <SampleBadge show={incident.is_sample} />
                </td>
                <td>
                  <StatusBadge value={incident.status} />
                </td>
                <td>{formatWhen(incident.reported_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Maintenance</h2>
      {maintenance.length === 0 ? (
        <p className="muted">No maintenance for this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Summary</th>
              <th>Status</th>
              <th>Scheduled</th>
            </tr>
          </thead>
          <tbody>
            {maintenance.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/maintenance/${job.id}`}>{job.summary}</Link>
                  <SampleBadge show={job.is_sample} />
                </td>
                <td>
                  <StatusBadge value={job.status} />
                </td>
                <td>{formatWhen(job.scheduled_for)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Site visits</h2>
      {visits.length === 0 ? (
        <p className="muted">No site visits for this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Purpose</th>
              <th>Visited</th>
            </tr>
          </thead>
          <tbody>
            {visits.map((visit) => (
              <tr key={visit.id}>
                <td>
                  <Link href={`/visits/${visit.id}`}>{visit.purpose}</Link>
                  <SampleBadge show={visit.is_sample} />
                </td>
                <td>{formatWhen(visit.visited_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Complaints</h2>
      {complaints.length === 0 ? (
        <p className="muted">No complaints for this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => (
              <tr key={complaint.id}>
                <td>
                  <Link href={`/complaints/${complaint.id}`}>{complaint.title}</Link>
                  <SampleBadge show={complaint.is_sample} />
                </td>
                <td>
                  <StatusBadge value={complaint.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Warranty</h2>
      {warranties.length === 0 ? (
        <p className="muted">No warranty for this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Starts</th>
              <th>Ends</th>
            </tr>
          </thead>
          <tbody>
            {warranties.map((warranty) => (
              <tr key={warranty.id}>
                <td>
                  <Link href={`/warranties/${warranty.id}`}>{formatDate(warranty.starts_on)}</Link>
                  <SampleBadge show={warranty.is_sample} />
                </td>
                <td>{formatDate(warranty.ends_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>AMC</h2>
      {amc.length === 0 ? (
        <p className="muted">No AMC covering this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Status</th>
              <th>Ends</th>
            </tr>
          </thead>
          <tbody>
            {amc.map((contract) => (
              <tr key={contract.id}>
                <td>
                  <Link href={`/amc/${contract.id}`}>{contract.customer_name}</Link>
                  <SampleBadge show={contract.is_sample} />
                </td>
                <td>
                  <StatusBadge value={contract.status} />
                </td>
                <td>{formatDate(contract.ends_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Components</h2>
      {components.length === 0 ? (
        <p className="muted">No spare parts recorded on this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Spare part</th>
              <th>Quantity</th>
            </tr>
          </thead>
          <tbody>
            {components.map((component) => (
              <tr key={component.id}>
                <td>
                  <Link href={`/components/${component.id}`}>
                    {component.part_name} ({component.part_code})
                  </Link>
                  <SampleBadge show={component.is_sample} />
                </td>
                <td>{component.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Costs</h2>
      {costs.length === 0 ? (
        <p className="muted">No costs recorded for this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Incurred</th>
            </tr>
          </thead>
          <tbody>
            {costs.map((cost) => (
              <tr key={cost.id}>
                <td>
                  <Link href={`/costs/${cost.id}`}>{formatMoney(cost.amount)}</Link>
                  <SampleBadge show={cost.is_sample} />
                </td>
                <td>{formatDate(cost.incurred_on)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Readings</h2>
      {readings.length === 0 ? (
        <p className="muted">No readings for this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Metric</th>
              <th>Value</th>
              <th>Recorded</th>
            </tr>
          </thead>
          <tbody>
            {readings.map((reading) => (
              <tr key={reading.id}>
                <td>
                  <Link href={`/readings/${reading.id}`}>{reading.metric}</Link>
                  <SampleBadge show={reading.is_sample} />
                </td>
                <td>{reading.value}</td>
                <td>{formatWhen(reading.recorded_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <h2>Alerts</h2>
      {alerts.length === 0 ? (
        <p className="muted">No monitoring alerts for this device.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Message</th>
              <th>Status</th>
              <th>Raised</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id}>
                <td>
                  <Link href={`/alerts/${alert.id}`}>{alert.message}</Link>
                  <SampleBadge show={alert.is_sample} />
                </td>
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
