/** Shape returned by server actions to forms using useActionState. */
export type FormState = { ok: boolean; message?: string; errors?: Record<string, string> };

export const initialFormState: FormState = { ok: false };

export function text(form: FormData, key: string): string {
  const v = form.get(key);
  return typeof v === "string" ? v.trim() : "";
}
