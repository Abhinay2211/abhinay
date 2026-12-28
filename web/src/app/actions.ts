"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { errorMessage, fromDatetimeLocal, optional, required, requiredNumber } from "@/lib/form";
import {
  createCostEntry,
  createDeviceComponent,
  createInventoryItem,
  createPriceListItem,
  createPurchase,
  createQuotation,
  createSparePart,
  isCostRelatedKind,
  updateCostEntry,
  updateDeviceComponent,
  updateInventoryItem,
  updatePriceListItem,
  updatePurchase,
  updateQuotation,
  updateSparePart,
  type QuotationLineInput,
} from "@/lib/commercial";
import {
  createAmcContract,
  createComplaint,
  createMaintenance,
  createSiteVisit,
  createTask,
  createWarranty,
  isTaskRelatedKind,
  updateAmcContract,
  updateComplaint,
  updateMaintenance,
  updateSiteVisit,
  updateTask,
  updateWarranty,
} from "@/lib/service";
import {
  createCustomer,
  createDevice,
  createIncident,
  createProduct,
  createSite,
  updateCustomer,
  updateDevice,
  updateIncident,
  updateProduct,
  updateSite,
} from "@/lib/records";
import {
  createConfiguration,
  createDeviceReading,
  createFirmwareDeployment,
  createFirmwareRelease,
  createMonitoringAlert,
  updateConfiguration,
  updateDeviceReading,
  updateFirmwareDeployment,
  updateFirmwareRelease,
  updateMonitoringAlert,
} from "@/lib/technical";
import type {
  AmcStatus,
  ComplaintStatus,
  DeviceStatus,
  FirmwareDeploymentStatus,
  IncidentSeverity,
  IncidentStatus,
  MaintenanceStatus,
  MonitoringAlertStatus,
  QuotationStatus,
  TaskRelatedKind,
  TaskStatus,
} from "@/lib/types";

function fail(path: string, error: unknown): never {
  redirect(`${path}?error=${encodeURIComponent(errorMessage(error))}`);
}

function refreshAll() {
  revalidatePath("/", "layout");
}

export async function createCustomerAction(formData: FormData) {
  try {
    const id = await createCustomer({
      name: required(formData, "name"),
      contact_name: optional(formData, "contact_name"),
      contact_email: optional(formData, "contact_email"),
      contact_phone: optional(formData, "contact_phone"),
    });
    refreshAll();
    redirect(`/customers/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/customers/new", error);
  }
}

export async function updateCustomerAction(id: string, formData: FormData) {
  try {
    await updateCustomer(id, {
      name: required(formData, "name"),
      contact_name: optional(formData, "contact_name"),
      contact_email: optional(formData, "contact_email"),
      contact_phone: optional(formData, "contact_phone"),
    });
    refreshAll();
    redirect(`/customers/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/customers/${id}/edit`, error);
  }
}

export async function createSiteAction(formData: FormData) {
  try {
    const id = await createSite({
      customer_id: required(formData, "customer_id"),
      name: required(formData, "name"),
      address: required(formData, "address"),
    });
    refreshAll();
    redirect(`/sites/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/sites/new", error);
  }
}

export async function updateSiteAction(id: string, formData: FormData) {
  try {
    await updateSite(id, {
      customer_id: required(formData, "customer_id"),
      name: required(formData, "name"),
      address: required(formData, "address"),
    });
    refreshAll();
    redirect(`/sites/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/sites/${id}/edit`, error);
  }
}

export async function createProductAction(formData: FormData) {
  try {
    const id = await createProduct({
      name: required(formData, "name"),
      model_code: required(formData, "model_code"),
    });
    refreshAll();
    redirect(`/products/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/products/new", error);
  }
}

export async function updateProductAction(id: string, formData: FormData) {
  try {
    await updateProduct(id, {
      name: required(formData, "name"),
      model_code: required(formData, "model_code"),
    });
    refreshAll();
    redirect(`/products/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/products/${id}/edit`, error);
  }
}

export async function createDeviceAction(formData: FormData) {
  try {
    const id = await createDevice({
      product_id: required(formData, "product_id"),
      serial_number: required(formData, "serial_number"),
      customer_id: optional(formData, "customer_id"),
      site_id: optional(formData, "site_id"),
      status: required(formData, "status") as DeviceStatus,
    });
    refreshAll();
    redirect(`/devices/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/devices/new", error);
  }
}

export async function updateDeviceAction(id: string, formData: FormData) {
  try {
    await updateDevice(id, {
      product_id: required(formData, "product_id"),
      serial_number: required(formData, "serial_number"),
      customer_id: optional(formData, "customer_id"),
      site_id: optional(formData, "site_id"),
      status: required(formData, "status") as DeviceStatus,
    });
    refreshAll();
    redirect(`/devices/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/devices/${id}/edit`, error);
  }
}

export async function createIncidentAction(formData: FormData) {
  try {
    const id = await createIncident({
      device_id: required(formData, "device_id"),
      site_id: required(formData, "site_id"),
      title: required(formData, "title"),
      description: required(formData, "description"),
      status: required(formData, "status") as IncidentStatus,
      severity: required(formData, "severity") as IncidentSeverity,
      reported_at: fromDatetimeLocal(required(formData, "reported_at")),
    });
    refreshAll();
    redirect(`/incidents/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/incidents/new", error);
  }
}

export async function updateIncidentAction(id: string, formData: FormData) {
  try {
    await updateIncident(id, {
      device_id: required(formData, "device_id"),
      site_id: required(formData, "site_id"),
      title: required(formData, "title"),
      description: required(formData, "description"),
      status: required(formData, "status") as IncidentStatus,
      severity: required(formData, "severity") as IncidentSeverity,
      reported_at: fromDatetimeLocal(required(formData, "reported_at")),
    });
    refreshAll();
    redirect(`/incidents/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/incidents/${id}/edit`, error);
  }
}

function deviceIds(formData: FormData): string[] {
  return formData.getAll("device_ids").map((value) => String(value)).filter(Boolean);
}

export async function createMaintenanceAction(formData: FormData) {
  try {
    const id = await createMaintenance({
      device_id: required(formData, "device_id"),
      site_id: required(formData, "site_id"),
      incident_id: optional(formData, "incident_id"),
      scheduled_for: fromDatetimeLocal(required(formData, "scheduled_for")),
      status: required(formData, "status") as MaintenanceStatus,
      summary: required(formData, "summary"),
    });
    refreshAll();
    redirect(`/maintenance/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/maintenance/new", error);
  }
}

export async function updateMaintenanceAction(id: string, formData: FormData) {
  try {
    await updateMaintenance(id, {
      device_id: required(formData, "device_id"),
      site_id: required(formData, "site_id"),
      incident_id: optional(formData, "incident_id"),
      scheduled_for: fromDatetimeLocal(required(formData, "scheduled_for")),
      status: required(formData, "status") as MaintenanceStatus,
      summary: required(formData, "summary"),
    });
    refreshAll();
    redirect(`/maintenance/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/maintenance/${id}/edit`, error);
  }
}

export async function createSiteVisitAction(formData: FormData) {
  try {
    const id = await createSiteVisit({
      site_id: required(formData, "site_id"),
      device_id: optional(formData, "device_id"),
      visited_at: fromDatetimeLocal(required(formData, "visited_at")),
      purpose: required(formData, "purpose"),
      outcome: required(formData, "outcome"),
    });
    refreshAll();
    redirect(`/visits/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/visits/new", error);
  }
}

export async function updateSiteVisitAction(id: string, formData: FormData) {
  try {
    await updateSiteVisit(id, {
      site_id: required(formData, "site_id"),
      device_id: optional(formData, "device_id"),
      visited_at: fromDatetimeLocal(required(formData, "visited_at")),
      purpose: required(formData, "purpose"),
      outcome: required(formData, "outcome"),
    });
    refreshAll();
    redirect(`/visits/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/visits/${id}/edit`, error);
  }
}

export async function createComplaintAction(formData: FormData) {
  try {
    const id = await createComplaint({
      customer_id: required(formData, "customer_id"),
      site_id: optional(formData, "site_id"),
      device_id: optional(formData, "device_id"),
      incident_id: optional(formData, "incident_id"),
      title: required(formData, "title"),
      description: required(formData, "description"),
      status: required(formData, "status") as ComplaintStatus,
      opened_at: fromDatetimeLocal(required(formData, "opened_at")),
    });
    refreshAll();
    redirect(`/complaints/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/complaints/new", error);
  }
}

export async function updateComplaintAction(id: string, formData: FormData) {
  try {
    await updateComplaint(id, {
      customer_id: required(formData, "customer_id"),
      site_id: optional(formData, "site_id"),
      device_id: optional(formData, "device_id"),
      incident_id: optional(formData, "incident_id"),
      title: required(formData, "title"),
      description: required(formData, "description"),
      status: required(formData, "status") as ComplaintStatus,
      opened_at: fromDatetimeLocal(required(formData, "opened_at")),
    });
    refreshAll();
    redirect(`/complaints/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/complaints/${id}/edit`, error);
  }
}

export async function createWarrantyAction(formData: FormData) {
  try {
    const id = await createWarranty({
      device_id: required(formData, "device_id"),
      starts_on: required(formData, "starts_on"),
      ends_on: required(formData, "ends_on"),
    });
    refreshAll();
    redirect(`/warranties/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/warranties/new", error);
  }
}

export async function updateWarrantyAction(id: string, formData: FormData) {
  try {
    await updateWarranty(id, {
      device_id: required(formData, "device_id"),
      starts_on: required(formData, "starts_on"),
      ends_on: required(formData, "ends_on"),
    });
    refreshAll();
    redirect(`/warranties/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/warranties/${id}/edit`, error);
  }
}

export async function createAmcAction(formData: FormData) {
  try {
    const id = await createAmcContract({
      customer_id: required(formData, "customer_id"),
      starts_on: required(formData, "starts_on"),
      ends_on: required(formData, "ends_on"),
      status: required(formData, "status") as AmcStatus,
      device_ids: deviceIds(formData),
    });
    refreshAll();
    redirect(`/amc/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/amc/new", error);
  }
}

export async function updateAmcAction(id: string, formData: FormData) {
  try {
    await updateAmcContract(id, {
      customer_id: required(formData, "customer_id"),
      starts_on: required(formData, "starts_on"),
      ends_on: required(formData, "ends_on"),
      status: required(formData, "status") as AmcStatus,
      device_ids: deviceIds(formData),
    });
    refreshAll();
    redirect(`/amc/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/amc/${id}/edit`, error);
  }
}

export async function createTaskAction(formData: FormData) {
  try {
    const related = required(formData, "related");
    const [kind, relatedId] = related.split(":");
    const id = await createTask({
      title: required(formData, "title"),
      status: required(formData, "status") as TaskStatus,
      due_at: fromDatetimeLocal(required(formData, "due_at")),
      related_kind: relatedKindFrom(kind),
      related_id: relatedId,
    });
    refreshAll();
    redirect(`/tasks/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/tasks/new", error);
  }
}

export async function updateTaskAction(id: string, formData: FormData) {
  try {
    const related = required(formData, "related");
    const [kind, relatedId] = related.split(":");
    await updateTask(id, {
      title: required(formData, "title"),
      status: required(formData, "status") as TaskStatus,
      due_at: fromDatetimeLocal(required(formData, "due_at")),
      related_kind: relatedKindFrom(kind),
      related_id: relatedId,
    });
    refreshAll();
    redirect(`/tasks/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/tasks/${id}/edit`, error);
  }
}

function relatedKindFrom(value: string | undefined): TaskRelatedKind {
  if (!value || !isTaskRelatedKind(value)) throw new Error("Related record is required.");
  return value;
}

function quotationLinesFrom(formData: FormData): QuotationLineInput[] {
  const lines: QuotationLineInput[] = [];
  for (let index = 1; index <= 3; index += 1) {
    const productId = optional(formData, `line_product_${index}`);
    const quantity = optional(formData, `line_quantity_${index}`);
    const unitPrice = optional(formData, `line_unit_price_${index}`);
    if (productId === "" && quantity === "" && unitPrice === "") continue;
    if (productId === "" || quantity === "" || unitPrice === "") {
      throw new Error("Each quotation line needs a product, quantity, and unit price.");
    }
    lines.push({
      product_id: productId,
      quantity: Number(quantity),
      unit_price: Number(unitPrice),
    });
  }
  return lines;
}

function relatedFrom(formData: FormData): { kind: import("@/lib/types").CostRelatedKind; id: string } {
  const value = required(formData, "related");
  const [kind, id] = value.split(":");
  if (!kind || !id || !isCostRelatedKind(kind)) throw new Error("Related record is required.");
  return { kind, id };
}

export async function createSparePartAction(formData: FormData) {
  try {
    const id = await createSparePart({
      name: required(formData, "name"),
      part_code: required(formData, "part_code"),
    });
    refreshAll();
    redirect(`/spare-parts/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/spare-parts/new", error);
  }
}

export async function updateSparePartAction(id: string, formData: FormData) {
  try {
    await updateSparePart(id, {
      name: required(formData, "name"),
      part_code: required(formData, "part_code"),
    });
    refreshAll();
    redirect(`/spare-parts/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/spare-parts/${id}/edit`, error);
  }
}

export async function createPriceListAction(formData: FormData) {
  try {
    const id = await createPriceListItem({
      product_id: required(formData, "product_id"),
      unit_price: requiredNumber(formData, "unit_price"),
      currency: required(formData, "currency"),
      effective_from: required(formData, "effective_from"),
    });
    refreshAll();
    redirect(`/price-list/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/price-list/new", error);
  }
}

export async function updatePriceListAction(id: string, formData: FormData) {
  try {
    await updatePriceListItem(id, {
      product_id: required(formData, "product_id"),
      unit_price: requiredNumber(formData, "unit_price"),
      currency: required(formData, "currency"),
      effective_from: required(formData, "effective_from"),
    });
    refreshAll();
    redirect(`/price-list/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/price-list/${id}/edit`, error);
  }
}

export async function createQuotationAction(formData: FormData) {
  try {
    const id = await createQuotation({
      customer_id: required(formData, "customer_id"),
      status: required(formData, "status") as QuotationStatus,
      quoted_on: required(formData, "quoted_on"),
      lines: quotationLinesFrom(formData),
    });
    refreshAll();
    redirect(`/quotations/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/quotations/new", error);
  }
}

export async function updateQuotationAction(id: string, formData: FormData) {
  try {
    await updateQuotation(id, {
      customer_id: required(formData, "customer_id"),
      status: required(formData, "status") as QuotationStatus,
      quoted_on: required(formData, "quoted_on"),
      lines: quotationLinesFrom(formData),
    });
    refreshAll();
    redirect(`/quotations/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/quotations/${id}/edit`, error);
  }
}

export async function createPurchaseAction(formData: FormData) {
  try {
    const id = await createPurchase({
      supplier_name: required(formData, "supplier_name"),
      reference_code: required(formData, "reference_code"),
      purchased_on: required(formData, "purchased_on"),
      spare_part_id: optional(formData, "spare_part_id"),
    });
    refreshAll();
    redirect(`/purchases/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/purchases/new", error);
  }
}

export async function updatePurchaseAction(id: string, formData: FormData) {
  try {
    await updatePurchase(id, {
      supplier_name: required(formData, "supplier_name"),
      reference_code: required(formData, "reference_code"),
      purchased_on: required(formData, "purchased_on"),
      spare_part_id: optional(formData, "spare_part_id"),
    });
    refreshAll();
    redirect(`/purchases/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/purchases/${id}/edit`, error);
  }
}

export async function createInventoryAction(formData: FormData) {
  try {
    const id = await createInventoryItem({
      item_kind: required(formData, "item_kind"),
      product_id: optional(formData, "product_id"),
      spare_part_id: optional(formData, "spare_part_id"),
      quantity_on_hand: requiredNumber(formData, "quantity_on_hand"),
    });
    refreshAll();
    redirect(`/inventory/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/inventory/new", error);
  }
}

export async function updateInventoryAction(id: string, formData: FormData) {
  try {
    await updateInventoryItem(id, {
      item_kind: required(formData, "item_kind"),
      product_id: optional(formData, "product_id"),
      spare_part_id: optional(formData, "spare_part_id"),
      quantity_on_hand: requiredNumber(formData, "quantity_on_hand"),
    });
    refreshAll();
    redirect(`/inventory/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/inventory/${id}/edit`, error);
  }
}

export async function createComponentAction(formData: FormData) {
  try {
    const id = await createDeviceComponent({
      device_id: required(formData, "device_id"),
      spare_part_id: required(formData, "spare_part_id"),
      quantity: requiredNumber(formData, "quantity"),
    });
    refreshAll();
    redirect(`/components/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/components/new", error);
  }
}

export async function updateComponentAction(id: string, formData: FormData) {
  try {
    await updateDeviceComponent(id, {
      device_id: required(formData, "device_id"),
      spare_part_id: required(formData, "spare_part_id"),
      quantity: requiredNumber(formData, "quantity"),
    });
    refreshAll();
    redirect(`/components/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/components/${id}/edit`, error);
  }
}

export async function createCostAction(formData: FormData) {
  try {
    const related = relatedFrom(formData);
    const id = await createCostEntry({
      related_kind: related.kind,
      related_id: related.id,
      amount: requiredNumber(formData, "amount"),
      incurred_on: required(formData, "incurred_on"),
    });
    refreshAll();
    redirect(`/costs/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/costs/new", error);
  }
}

export async function updateCostAction(id: string, formData: FormData) {
  try {
    const related = relatedFrom(formData);
    await updateCostEntry(id, {
      related_kind: related.kind,
      related_id: related.id,
      amount: requiredNumber(formData, "amount"),
      incurred_on: required(formData, "incurred_on"),
    });
    refreshAll();
    redirect(`/costs/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/costs/${id}/edit`, error);
  }
}

export async function createFirmwareReleaseAction(formData: FormData) {
  try {
    const id = await createFirmwareRelease({
      product_id: required(formData, "product_id"),
      version: required(formData, "version"),
      released_on: required(formData, "released_on"),
    });
    refreshAll();
    redirect(`/firmware/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/firmware/new", error);
  }
}

export async function updateFirmwareReleaseAction(id: string, formData: FormData) {
  try {
    await updateFirmwareRelease(id, {
      product_id: required(formData, "product_id"),
      version: required(formData, "version"),
      released_on: required(formData, "released_on"),
    });
    refreshAll();
    redirect(`/firmware/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/firmware/${id}/edit`, error);
  }
}

export async function createDeploymentAction(formData: FormData) {
  try {
    const id = await createFirmwareDeployment({
      device_id: required(formData, "device_id"),
      firmware_release_id: required(formData, "firmware_release_id"),
      deployed_at: fromDatetimeLocal(required(formData, "deployed_at")),
      status: required(formData, "status") as FirmwareDeploymentStatus,
    });
    refreshAll();
    redirect(`/deployments/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/deployments/new", error);
  }
}

export async function updateDeploymentAction(id: string, formData: FormData) {
  try {
    await updateFirmwareDeployment(id, {
      device_id: required(formData, "device_id"),
      firmware_release_id: required(formData, "firmware_release_id"),
      deployed_at: fromDatetimeLocal(required(formData, "deployed_at")),
      status: required(formData, "status") as FirmwareDeploymentStatus,
    });
    refreshAll();
    redirect(`/deployments/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/deployments/${id}/edit`, error);
  }
}

export async function createConfigurationAction(formData: FormData) {
  try {
    const id = await createConfiguration({
      device_id: required(formData, "device_id"),
      recorded_at: fromDatetimeLocal(required(formData, "recorded_at")),
      config_json: required(formData, "config_json"),
    });
    refreshAll();
    redirect(`/configurations/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/configurations/new", error);
  }
}

export async function updateConfigurationAction(id: string, formData: FormData) {
  try {
    await updateConfiguration(id, {
      device_id: required(formData, "device_id"),
      recorded_at: fromDatetimeLocal(required(formData, "recorded_at")),
      config_json: required(formData, "config_json"),
    });
    refreshAll();
    redirect(`/configurations/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/configurations/${id}/edit`, error);
  }
}

export async function createReadingAction(formData: FormData) {
  try {
    const id = await createDeviceReading({
      device_id: required(formData, "device_id"),
      recorded_at: fromDatetimeLocal(required(formData, "recorded_at")),
      metric: required(formData, "metric"),
      value: required(formData, "value"),
    });
    refreshAll();
    redirect(`/readings/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/readings/new", error);
  }
}

export async function updateReadingAction(id: string, formData: FormData) {
  try {
    await updateDeviceReading(id, {
      device_id: required(formData, "device_id"),
      recorded_at: fromDatetimeLocal(required(formData, "recorded_at")),
      metric: required(formData, "metric"),
      value: required(formData, "value"),
    });
    refreshAll();
    redirect(`/readings/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/readings/${id}/edit`, error);
  }
}

export async function createAlertAction(formData: FormData) {
  try {
    const id = await createMonitoringAlert({
      device_id: required(formData, "device_id"),
      raised_at: fromDatetimeLocal(required(formData, "raised_at")),
      status: required(formData, "status") as MonitoringAlertStatus,
      message: required(formData, "message"),
    });
    refreshAll();
    redirect(`/alerts/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail("/alerts/new", error);
  }
}

export async function updateAlertAction(id: string, formData: FormData) {
  try {
    await updateMonitoringAlert(id, {
      device_id: required(formData, "device_id"),
      raised_at: fromDatetimeLocal(required(formData, "raised_at")),
      status: required(formData, "status") as MonitoringAlertStatus,
      message: required(formData, "message"),
    });
    refreshAll();
    redirect(`/alerts/${id}`);
  } catch (error) {
    if (isRedirect(error)) throw error;
    fail(`/alerts/${id}/edit`, error);
  }
}

function isRedirect(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof (error as { digest?: unknown }).digest === "string" &&
    (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
  );
}
