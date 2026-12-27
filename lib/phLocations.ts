export interface PhLocationItem {
  code: string;
  name: string;
}

export interface PhProvince extends PhLocationItem {
  isRegion?: boolean;
}

const PSGC_BASE_URL = "https://psgc.gitlab.io/api";

export const METRO_MANILA_PROVINCE: PhProvince = {
  code: "130000000",
  name: "Metro Manila (NCR)",
  isRegion: true,
};

let cachedProvinces: PhProvince[] | null = null;
const citiesCache = new Map<string, PhLocationItem[]>();
const barangaysCache = new Map<string, PhLocationItem[]>();

interface PsgcRawItem {
  code: string;
  name: string;
}

function sortByName<T extends PhLocationItem>(items: T[]): T[] {
  return [...items].sort((a, b) => a.name.localeCompare(b.name, "en-PH"));
}

async function fetchPsgcList(url: string): Promise<PhLocationItem[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`PSGC request failed (${response.status})`);
  }
  const data = (await response.json()) as PsgcRawItem[];
  if (!Array.isArray(data)) return [];
  return sortByName(
    data
      .filter((item) => Boolean(item?.code && item?.name))
      .map((item) => ({
        code: String(item.code),
        name: String(item.name).trim(),
      }))
  );
}

export async function fetchPhProvinces(): Promise<PhProvince[]> {
  if (cachedProvinces) return cachedProvinces;
  const provinces = await fetchPsgcList(`${PSGC_BASE_URL}/provinces.json`);
  cachedProvinces = [METRO_MANILA_PROVINCE, ...provinces];
  return cachedProvinces;
}

export async function fetchPhCities(
  provinceCode: string
): Promise<PhLocationItem[]> {
  if (!provinceCode) return [];
  const cached = citiesCache.get(provinceCode);
  if (cached) return cached;

  const url =
    provinceCode === METRO_MANILA_PROVINCE.code
      ? `${PSGC_BASE_URL}/regions/${METRO_MANILA_PROVINCE.code}/cities-municipalities.json`
      : `${PSGC_BASE_URL}/provinces/${provinceCode}/cities-municipalities.json`;

  const cities = await fetchPsgcList(url);
  citiesCache.set(provinceCode, cities);
  return cities;
}

export async function fetchPhBarangays(
  cityCode: string
): Promise<PhLocationItem[]> {
  if (!cityCode) return [];
  const cached = barangaysCache.get(cityCode);
  if (cached) return cached;

  const barangays = await fetchPsgcList(
    `${PSGC_BASE_URL}/cities-municipalities/${cityCode}/barangays.json`
  );
  barangaysCache.set(cityCode, barangays);
  return barangays;
}
