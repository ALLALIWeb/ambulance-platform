/** Lit toutes les lignes d'une requête, par pages (PostgREST plafonne chaque réponse à 1000 lignes). */
export async function fetchAll<T>(
  page: (from: number, to: number) => PromiseLike<{ data: unknown; error: { message: string } | null }>,
  max = 20_000,
): Promise<T[]> {
  const SIZE = 1000;
  const rows: T[] = [];
  while (rows.length < max) {
    const { data, error } = await page(rows.length, rows.length + SIZE - 1);
    if (error) throw new Error(error.message);
    const got = (data ?? []) as T[];
    rows.push(...got);
    if (got.length < SIZE) break;
  }
  return rows;
}

