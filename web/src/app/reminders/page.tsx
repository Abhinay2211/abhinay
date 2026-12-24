import Link from "next/link";
import { SampleBadge } from "@/components/SampleBadge";
import { formatDate, formatWhen } from "@/lib/form";
import { listReminders } from "@/lib/service";

export default async function RemindersPage() {
  const reminders = await listReminders();
  return (
    <>
      <div className="page-header">
        <h1>Reminders</h1>
      </div>
      <p className="sample-note">
        Upcoming and overdue maintenance, warranty end, and AMC end dates for the next 30 days. Rows marked{" "}
        <strong>Sample</strong> are seed records.
      </p>
      {reminders.length === 0 ? (
        <p className="muted">No reminders in the next 30 days.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Type</th>
              <th>Due</th>
            </tr>
          </thead>
          <tbody>
            {reminders.map((reminder) => (
              <tr key={`${reminder.kind}-${reminder.id}`}>
                <td>
                  <Link href={reminder.href}>{reminder.title}</Link>
                  <SampleBadge show={reminder.is_sample} />
                </td>
                <td>{reminder.kind}</td>
                <td className={reminder.overdue ? "reminder-overdue" : undefined}>
                  {reminder.kind === "maintenance" ? formatWhen(reminder.due_on) : formatDate(reminder.due_on)}
                  {reminder.overdue ? " · overdue" : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
