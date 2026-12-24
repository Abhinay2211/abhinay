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

export type QuotationStatus = "draft" | "sent" | "accepted" | "declined";
export type CostRelatedKind = "quotation" | "purchase" | "maintenance" | "device";

export type SparePart = {
  id: string;
  name: string;
  part_code: string;
  is_sample: boolean;
};

export type PriceListItem = {
  id: string;
  product_id: string;
  unit_price: string | number;
  currency: string;
  effective_from: string | Date;
  is_sample: boolean;
};

export type PriceListRow = PriceListItem & {
  product_name: string;
  model_code: string;
};

export type Quotation = {
  id: string;
  customer_id: string;
  status: QuotationStatus;
  quoted_on: string | Date;
  is_sample: boolean;
};

export type QuotationListRow = Quotation & {
  customer_name: string;
  line_count: string | number;
  total: string | number;
};

export type QuotationLine = {
  id: string;
  quotation_id: string;
  product_id: string;
  quantity: number;
  unit_price: string | number;
  product_name: string;
  model_code: string;
};

export type PurchaseReference = {
  id: string;
  supplier_name: string;
  reference_code: string;
  purchased_on: string | Date;
  spare_part_id: string | null;
  is_sample: boolean;
};

export type PurchaseListRow = PurchaseReference & {
  part_name: string | null;
  part_code: string | null;
};

export type InventoryItem = {
  id: string;
  product_id: string | null;
  spare_part_id: string | null;
  quantity_on_hand: number;
  is_sample: boolean;
};

export type InventoryListRow = InventoryItem & {
  item_name: string;
  item_code: string;
  item_kind: "product" | "spare_part";
};

export type DeviceComponent = {
  id: string;
  device_id: string;
  spare_part_id: string;
  quantity: number;
  is_sample: boolean;
};

export type DeviceComponentRow = DeviceComponent & {
  serial_number: string;
  part_name: string;
  part_code: string;
};

export type CostEntry = {
  id: string;
  related_kind: CostRelatedKind;
  related_id: string;
  amount: string | number;
  incurred_on: string | Date;
  is_sample: boolean;
};

export type FirmwareDeploymentStatus = "pending" | "deployed" | "failed";
export type MonitoringAlertStatus = "open" | "acknowledged" | "closed";

export type FirmwareRelease = {
  id: string;
  product_id: string;
  version: string;
  released_on: string | Date;
  is_sample: boolean;
};

export type FirmwareReleaseRow = FirmwareRelease & {
  product_name: string;
  model_code: string;
};

export type FirmwareDeployment = {
  id: string;
  device_id: string;
  firmware_release_id: string;
  deployed_at: string | Date;
  status: FirmwareDeploymentStatus;
  is_sample: boolean;
};

export type FirmwareDeploymentRow = FirmwareDeployment & {
  serial_number: string;
  version: string;
  product_name: string;
};

export type ConfigurationHistory = {
  id: string;
  device_id: string;
  recorded_at: string | Date;
  config_json: string;
  is_sample: boolean;
};

export type ConfigurationHistoryRow = ConfigurationHistory & {
  serial_number: string;
};

export type DeviceReading = {
  id: string;
  device_id: string;
  recorded_at: string | Date;
  metric: string;
  value: string;
  is_sample: boolean;
};

export type DeviceReadingRow = DeviceReading & {
  serial_number: string;
};

export type MonitoringAlert = {
  id: string;
  device_id: string;
  raised_at: string | Date;
  status: MonitoringAlertStatus;
  message: string;
  is_sample: boolean;
};

export type MonitoringAlertRow = MonitoringAlert & {
  serial_number: string;
};
