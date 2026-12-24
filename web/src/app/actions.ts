"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { errorMessage, fromDatetimeLocal, optional, required } from "@/lib/form";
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
import type {
  AmcStatus,
  ComplaintStatus,
  DeviceStatus,
  IncidentSeverity,
  IncidentStatus,
  MaintenanceStatus,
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

function isRedirect(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof (error as { digest?: unknown }).digest === "string" &&
    (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
  );
}
