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
