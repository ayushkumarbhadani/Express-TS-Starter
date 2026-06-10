export type SortOrder =
  | "asc"
  | "desc";

export interface ListQuery {
  page: number;
  limit: number;
  search?: string | undefined;
}