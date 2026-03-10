export type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function exampleRequest(): Promise<ApiResult<null>> {
  return { ok: true, data: null };
}
