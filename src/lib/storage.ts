"use client";

import { useSyncExternalStore } from "react";
import type { StoredDonation, StoredRegistration } from "./nonprofit";

const DONATIONS_KEY = "ycin_donations_v1";
const REGISTRATIONS_KEY = "ycin_registrations_v1";
const DONATIONS_EVENT = "ycin:donations-updated";
const REGISTRATIONS_EVENT = "ycin:registrations-updated";

const EMPTY_DONATIONS: StoredDonation[] = [];
const EMPTY_REGISTRATIONS: StoredRegistration[] = [];

let cachedDonationsRaw: string | null = null;
let cachedDonationsParsed: StoredDonation[] = EMPTY_DONATIONS;

let cachedRegistrationsRaw: string | null = null;
let cachedRegistrationsParsed: StoredRegistration[] = EMPTY_REGISTRATIONS;

function readStorageArray<T>(key: string): { raw: string | null; data: T[] } {
  if (typeof window === "undefined") {
    return { raw: null, data: [] };
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return { raw: null, data: [] };
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { raw, data: [] };
    }
    return { raw, data: parsed as T[] };
  } catch {
    return { raw: null, data: [] };
  }
}

function getDonationsSnapshot(): StoredDonation[] {
  if (typeof window === "undefined") {
    return EMPTY_DONATIONS;
  }
  const raw = window.localStorage.getItem(DONATIONS_KEY);
  if (raw === cachedDonationsRaw) {
    return cachedDonationsParsed;
  }
  cachedDonationsRaw = raw;
  const result = readStorageArray<StoredDonation>(DONATIONS_KEY);
  cachedDonationsParsed = result.data;
  return cachedDonationsParsed;
}

function getRegistrationsSnapshot(): StoredRegistration[] {
  if (typeof window === "undefined") {
    return EMPTY_REGISTRATIONS;
  }
  const raw = window.localStorage.getItem(REGISTRATIONS_KEY);
  if (raw === cachedRegistrationsRaw) {
    return cachedRegistrationsParsed;
  }
  cachedRegistrationsRaw = raw;
  const result = readStorageArray<StoredRegistration>(REGISTRATIONS_KEY);
  cachedRegistrationsParsed = result.data;
  return cachedRegistrationsParsed;
}

function subscribeDonations(callback: () => void): () => void {
  const handleStorage = (event: StorageEvent): void => {
    if (event.key === DONATIONS_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(DONATIONS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(DONATIONS_EVENT, callback);
  };
}

function subscribeRegistrations(callback: () => void): () => void {
  const handleStorage = (event: StorageEvent): void => {
    if (event.key === REGISTRATIONS_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(REGISTRATIONS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(REGISTRATIONS_EVENT, callback);
  };
}

/**
 * Persists a newly submitted donation in localStorage and notifies subscribers.
 */
export function saveDonation(donation: StoredDonation): void {
  if (typeof window === "undefined") {
    return;
  }
  const current = readStorageArray<StoredDonation>(DONATIONS_KEY).data;
  const next = [donation, ...current];
  const serialized = JSON.stringify(next);
  window.localStorage.setItem(DONATIONS_KEY, serialized);
  cachedDonationsRaw = serialized;
  cachedDonationsParsed = next;
  window.dispatchEvent(new Event(DONATIONS_EVENT));
}

/**
 * Persists a newly submitted registration in localStorage and notifies subscribers.
 */
export function saveRegistration(registration: StoredRegistration): void {
  if (typeof window === "undefined") {
    return;
  }
  const current = readStorageArray<StoredRegistration>(REGISTRATIONS_KEY).data;
  const next = [registration, ...current];
  const serialized = JSON.stringify(next);
  window.localStorage.setItem(REGISTRATIONS_KEY, serialized);
  cachedRegistrationsRaw = serialized;
  cachedRegistrationsParsed = next;
  window.dispatchEvent(new Event(REGISTRATIONS_EVENT));
}

/**
 * SSR-safe React hook returning locally recorded donations.
 */
export function useStoredDonations(): StoredDonation[] {
  return useSyncExternalStore(
    subscribeDonations,
    getDonationsSnapshot,
    () => EMPTY_DONATIONS
  );
}

/**
 * SSR-safe React hook returning locally recorded online registrations.
 */
export function useStoredRegistrations(): StoredRegistration[] {
  return useSyncExternalStore(
    subscribeRegistrations,
    getRegistrationsSnapshot,
    () => EMPTY_REGISTRATIONS
  );
}
