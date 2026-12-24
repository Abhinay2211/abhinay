export type Customer = {
  id: string;
  name: string;
  contact_name: string | null;
  contact_email: string | null;
  contact_phone: string | null;
  is_sample: boolean;
};

export type Site = {
  id: string;
  customer_id: string;
  name: string;
  address: string;
  is_sample: boolean;
};

export type Product = {
  id: string;
  name: string;
  model_code: string;
  is_sample: boolean;
};

export type DeviceStatus = "in_stock" | "installed" | "decommissioned";

export type Device = {
  id: string;
  product_id: string;
  serial_number: string;
  customer_id: string | null;
  site_id: string | null;
  status: DeviceStatus;
  is_sample: boolean;
};

export type IncidentStatus = "open" | "investigating" | "resolved";
export type IncidentSeverity = "low" | "medium" | "high";

export type Incident = {
  id: string;
  device_id: string;
  site_id: string;
  title: string;
  description: string;
  status: IncidentStatus;
  severity: IncidentSeverity;
  reported_at: string | Date;
  is_sample: boolean;
};

export type SiteListRow = Site & { customer_name: string };
export type DeviceListRow = Device & {
  product_name: string;
  model_code: string;
  customer_name: string | null;
  site_name: string | null;
};
export type IncidentListRow = Incident & {
  serial_number: string;
  site_name: string;
  customer_id: string;
  customer_name: string;
};

export type MaintenanceStatus = "scheduled" | "completed" | "cancelled";
export type ComplaintStatus = "open" | "in_progress" | "closed";
export type TaskStatus = "open" | "done";
export type AmcStatus = "active" | "expired" | "cancelled";
export type TaskRelatedKind = "maintenance" | "site_visit" | "complaint" | "incident" | "warranty" | "amc";

export type MaintenanceJob = {
  id: string;
  device_id: string;
  site_id: string;
  incident_id: string | null;
  scheduled_for: string | Date;
  status: MaintenanceStatus;
  summary: string;
  is_sample: boolean;
};

export type MaintenanceListRow = MaintenanceJob & {
  serial_number: string;
  site_name: string;
  incident_title: string | null;
};

export type SiteVisit = {
  id: string;
  site_id: string;
  device_id: string | null;
  visited_at: string | Date;
  purpose: string;
  outcome: string;
  is_sample: boolean;
};

export type SiteVisitListRow = SiteVisit & {
  site_name: string;
  serial_number: string | null;
};

export type Complaint = {
  id: string;
  customer_id: string;
  site_id: string | null;
  device_id: string | null;
  incident_id: string | null;
  title: string;
  description: string;
  status: ComplaintStatus;
  opened_at: string | Date;
  is_sample: boolean;
};

export type ComplaintListRow = Complaint & {
  customer_name: string;
  site_name: string | null;
  serial_number: string | null;
  incident_title: string | null;
};

export type Warranty = {
  id: string;
  device_id: string;
  starts_on: string | Date;
  ends_on: string | Date;
  is_sample: boolean;
};

export type WarrantyListRow = Warranty & { serial_number: string };

export type AmcContract = {
  id: string;
  customer_id: string;
  starts_on: string | Date;
  ends_on: string | Date;
  status: AmcStatus;
  is_sample: boolean;
};

export type AmcListRow = AmcContract & {
  customer_name: string;
  device_count: string | number;
};

export type Task = {
  id: string;
  title: string;
  status: TaskStatus;
  due_at: string | Date;
  related_kind: TaskRelatedKind;
  related_id: string;
  is_sample: boolean;
};

export type Reminder = {
  kind: "maintenance" | "warranty" | "amc";
  id: string;
  title: string;
  due_on: string | Date;
  href: string;
  is_sample: boolean;
  overdue: boolean;
};
