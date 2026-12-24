"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { errorMessage, fromDatetimeLocal, optional, required } from "@/lib/form";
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
import type { DeviceStatus, IncidentSeverity, IncidentStatus } from "@/lib/types";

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

function isRedirect(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof (error as { digest?: unknown }).digest === "string" &&
    (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
  );
}
