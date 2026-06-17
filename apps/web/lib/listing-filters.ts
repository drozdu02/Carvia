export interface ListingFilters {
  brand?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  fuelType?: string[];
  bodyType?: string[];
  transmission?: string;
  maxMileage?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "ASC" | "DESC";
  page?: number;
  limit?: number;
}

export const FUEL_TYPE_MAP: Record<string, string> = {
  petrol: "PETROL",
  diesel: "DIESEL",
  hybrid: "HYBRID",
  electric: "ELECTRIC",
  lpg: "LPG",
};

export const BODY_TYPE_MAP: Record<string, string> = {
  sedan: "sedan",
  suv: "suv",
  hatchback: "hatchback",
  kombi: "wagon",
  coupe: "coupe",
  cabrio: "convertible",
};

export const FUEL_TYPE_LABELS: Record<string, string> = {
  petrol: "Benzyna",
  diesel: "Diesel",
  hybrid: "Hybryda",
  electric: "Elektryczny",
  lpg: "LPG",
};

export const BODY_TYPE_LABELS: Record<string, string> = {
  sedan: "Sedan",
  suv: "SUV",
  hatchback: "Hatchback",
  kombi: "Kombi",
  coupe: "Coupé",
  cabrio: "Kabriolet",
};

const SORT_PRESETS: Record<
  string,
  { sortBy: string; sortOrder: "ASC" | "DESC" }
> = {
  newest: { sortBy: "createdAt", sortOrder: "DESC" },
  "price-asc": { sortBy: "price", sortOrder: "ASC" },
  "price-desc": { sortBy: "price", sortOrder: "DESC" },
  "mileage-asc": { sortBy: "mileage", sortOrder: "ASC" },
  "year-desc": { sortBy: "year", sortOrder: "DESC" },
};

const getParam = (
  searchParams: Record<string, string | string[] | undefined>,
  key: string,
): string | undefined => {
  const value = searchParams[key];
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
};

const getParamList = (
  searchParams: Record<string, string | string[] | undefined>,
  key: string,
): string[] => {
  const value = searchParams[key];
  if (!value) {
    return [];
  }
  return Array.isArray(value) ? value : [value];
};

const parseNumber = (value?: string): number | undefined => {
  if (!value) {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

export const searchParamsToRecord = (
  searchParams: URLSearchParams,
): Record<string, string | string[]> => {
  const record: Record<string, string | string[]> = {};

  for (const key of new Set(searchParams.keys())) {
    const values = searchParams.getAll(key);
    if (values.length > 1) {
      record[key] = values;
    } else if (values[0]) {
      record[key] = values[0];
    }
  }

  return record;
};

export const parseListingFilters = (
  searchParams: Record<string, string | string[] | undefined>,
): ListingFilters => {
  const sortPreset = getParam(searchParams, "sort");
  const sort = sortPreset ? SORT_PRESETS[sortPreset] : undefined;

  return {
    brand: getParam(searchParams, "brand"),
    model: getParam(searchParams, "model"),
    minPrice: parseNumber(getParam(searchParams, "minPrice")),
    maxPrice: parseNumber(getParam(searchParams, "maxPrice")),
    minYear: parseNumber(getParam(searchParams, "minYear")),
    maxYear: parseNumber(getParam(searchParams, "maxYear")),
    fuelType: getParamList(searchParams, "fuelType"),
    bodyType: getParamList(searchParams, "bodyType"),
    transmission: getParam(searchParams, "transmission"),
    maxMileage: parseNumber(getParam(searchParams, "maxMileage")),
    search: getParam(searchParams, "search"),
    sortBy: sort?.sortBy,
    sortOrder: sort?.sortOrder,
    page: parseNumber(getParam(searchParams, "page")),
    limit: parseNumber(getParam(searchParams, "limit")),
  };
};

export const buildListingSearchParams = (
  filters: ListingFilters & { sort?: string },
): URLSearchParams => {
  const params = new URLSearchParams();

  if (filters.search) {
    params.set("search", filters.search);
  }
  if (filters.brand) {
    params.set("brand", filters.brand);
  }
  if (filters.model && filters.model !== "all") {
    params.set("model", filters.model);
  }
  if (filters.minPrice !== undefined) {
    params.set("minPrice", String(filters.minPrice));
  }
  if (filters.maxPrice !== undefined) {
    params.set("maxPrice", String(filters.maxPrice));
  }
  if (filters.minYear !== undefined) {
    params.set("minYear", String(filters.minYear));
  }
  if (filters.maxYear !== undefined) {
    params.set("maxYear", String(filters.maxYear));
  }
  if (filters.maxMileage !== undefined) {
    params.set("maxMileage", String(filters.maxMileage));
  }
  if (filters.transmission) {
    params.set("transmission", filters.transmission);
  }
  filters.fuelType?.forEach((value) => params.append("fuelType", value));
  filters.bodyType?.forEach((value) => params.append("bodyType", value));
  if (filters.sort) {
    params.set("sort", filters.sort);
  }

  return params;
};

export const listingFiltersToApiParams = (
  filters: ListingFilters,
): URLSearchParams => {
  const params = new URLSearchParams();

  if (filters.search) {
    params.set("search", filters.search);
  }
  if (filters.brand) {
    params.set("brand", filters.brand);
  }
  if (filters.model) {
    params.set("model", filters.model);
  }
  if (filters.minPrice !== undefined) {
    params.set("minPrice", String(filters.minPrice));
  }
  if (filters.maxPrice !== undefined) {
    params.set("maxPrice", String(filters.maxPrice));
  }
  if (filters.minYear !== undefined) {
    params.set("minYear", String(filters.minYear));
  }
  if (filters.maxYear !== undefined) {
    params.set("maxYear", String(filters.maxYear));
  }
  if (filters.maxMileage !== undefined) {
    params.set("maxMileage", String(filters.maxMileage));
  }
  if (filters.transmission) {
    params.set("transmission", filters.transmission);
  }
  filters.fuelType?.forEach((value) => params.append("fuelType", value));
  filters.bodyType?.forEach((value) => params.append("bodyType", value));
  if (filters.sortBy) {
    params.set("sortBy", filters.sortBy);
  }
  if (filters.sortOrder) {
    params.set("sortOrder", filters.sortOrder);
  }
  if (filters.page) {
    params.set("page", String(filters.page));
  }
  if (filters.limit) {
    params.set("limit", String(filters.limit));
  }

  return params;
};
