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

/**
 * Comme fetchAll, mais les pages partent en même temps (le nombre de lignes est demandé d'abord) :
 * deux allers-retours au lieu d'un par tranche de 1000 lignes.
 */
export async function fetchAllParallel<T>(
  count: () => PromiseLike<{ count: number | null; error: { message: string } | null }>,
  page: (from: number, to: number) => PromiseLike<{ data: unknown; error: { message: string } | null }>,
  max = 20_000,
): Promise<T[]> {
  const SIZE = 1000;
  const { count: n, error } = await count();
  if (error) throw new Error(error.message);
  const total = Math.min(n ?? 0, max);
  const pages = await Promise.all(Array.from({ length: Math.ceil(total / SIZE) }, (_, i) => page(i * SIZE, i * SIZE + SIZE - 1)));
  return pages.flatMap((p) => {
    if (p.error) throw new Error(p.error.message);
    return (p.data ?? []) as T[];
  });
}
