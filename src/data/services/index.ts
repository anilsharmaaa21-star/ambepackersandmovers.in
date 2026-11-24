import type { ServiceContent } from "./types";
import { content as householdShifting } from "./household-shifting";
import { content as officeRelocation } from "./office-relocation";
import { content as carTransportation } from "./car-transportation";
import { content as bikeTransportation } from "./bike-transportation";
import { content as packingUnpacking } from "./packing-unpacking";
import { content as storageWarehousing } from "./storage-warehousing";

export const serviceContents: Record<string, ServiceContent> = {
  [householdShifting.slug]: householdShifting,
  [officeRelocation.slug]: officeRelocation,
  [carTransportation.slug]: carTransportation,
  [bikeTransportation.slug]: bikeTransportation,
  [packingUnpacking.slug]: packingUnpacking,
  [storageWarehousing.slug]: storageWarehousing,
};
