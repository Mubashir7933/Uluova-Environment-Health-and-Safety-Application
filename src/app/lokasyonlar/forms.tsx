"use client";

import { useActionState } from "react";
import { Field, FormMessage, Input, Select, SubmitButton } from "@/components/ui/Field";
import { initialFormState } from "@/lib/form";
import { locationTypeLabel, locationTypes } from "@/lib/org-labels";
import { createDepartment, createLocation } from "./actions";

export function AddLocationForm() {
  const [state, action, pending] = useActionState(createLocation, initialFormState);
  const e = state.errors ?? {};

  return (
    <form action={action} className="space-y-3" noValidate>
      <Field label="Lokasyon adı" name="name" error={e.name}>
        <Input name="name" error={e.name} placeholder="ör. Yeni Taş Ocağı" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Kod" name="code" error={e.code}>
          <Input name="code" error={e.code} placeholder="OCK-C" />
        </Field>
        <Field label="Tür" name="type" error={e.type}>
          <Select name="type" error={e.type} defaultValue="">
            <option value="" disabled>
              Seçin
            </option>
            {locationTypes.map((t) => (
              <option key={t} value={t}>
                {locationTypeLabel[t]}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field label="İl (isteğe bağlı)" name="city">
        <Input name="city" placeholder="ör. Ankara" />
      </Field>
      <div className="flex items-center gap-3">
        <SubmitButton pending={pending}>Lokasyon ekle</SubmitButton>
        <FormMessage ok={state.ok} message={state.message} />
      </div>
    </form>
  );
}

export function AddDepartmentForm({ locationId }: { locationId: string }) {
  const [state, action, pending] = useActionState(createDepartment, initialFormState);
  const error = state.errors?.name;
  const inputId = `dept-${locationId}`;

  return (
    <form action={action} className="mt-3" noValidate>
      <input type="hidden" name="locationId" value={locationId} />
      <div className="flex gap-2">
        <label htmlFor={inputId} className="sr-only">
          Yeni birim adı
        </label>
        <input
          id={inputId}
          name="name"
          placeholder="Yeni birim ekle…"
          aria-invalid={!!error}
          className="min-w-0 flex-1 rounded-lg border border-line bg-canvas px-3 py-1.5 text-xs text-ink placeholder:text-faint focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg border border-line px-3 py-1.5 text-xs text-slate-200 hover:bg-white/5 disabled:opacity-60"
        >
          Ekle
        </button>
      </div>
      {(error || state.message) && (
        <p className={`mt-1 text-xs ${error ? "text-red-400" : "text-emerald-400"}`}>{error ?? state.message}</p>
      )}
    </form>
  );
}
