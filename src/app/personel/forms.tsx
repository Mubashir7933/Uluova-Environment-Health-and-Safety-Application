"use client";

import { useActionState, useState } from "react";
import { Field, FormMessage, Input, Select, SubmitButton } from "@/components/ui/Field";
import { initialFormState } from "@/lib/form";
import { roleKeys, roleLabel } from "@/lib/org-labels";
import type { LocationOption } from "@/lib/org";
import { createPerson } from "./actions";

export function AddPersonForm({ locations }: { locations: LocationOption[] }) {
  const [state, action, pending] = useActionState(createPerson, initialFormState);
  const [locationId, setLocationId] = useState("");
  const departments = locations.find((l) => l.id === locationId)?.departments ?? [];
  const e = state.errors ?? {};

  return (
    <form action={action} className="space-y-3" noValidate>
      <Field label="Ad soyad" name="fullName" error={e.fullName}>
        <Input name="fullName" error={e.fullName} autoComplete="off" />
      </Field>
      <Field label="E-posta" name="email" error={e.email}>
        <Input name="email" type="email" error={e.email} autoComplete="off" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Rol" name="role" error={e.role}>
          <Select name="role" error={e.role} defaultValue="">
            <option value="" disabled>
              Seçin
            </option>
            {roleKeys.map((r) => (
              <option key={r} value={r}>
                {roleLabel[r]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Unvan" name="title">
          <Input name="title" placeholder="ör. Ocak Şefi" />
        </Field>
      </div>
      <Field label="Telefon (isteğe bağlı)" name="phone">
        <Input name="phone" type="tel" />
      </Field>
      <Field label="Sorumlu olduğu lokasyon" name="locationId" error={e.locationId}>
        <Select name="locationId" error={e.locationId} value={locationId} onChange={(ev) => setLocationId(ev.target.value)}>
          <option value="" disabled>
            Seçin
          </option>
          {locations.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Birim (boş = tüm lokasyon)" name="departmentId" error={e.departmentId}>
        <Select name="departmentId" error={e.departmentId} disabled={!locationId} key={locationId} defaultValue="">
          <option value="">Tüm lokasyon</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </Select>
      </Field>
      <div className="flex items-center gap-3">
        <SubmitButton pending={pending}>Personel ekle</SubmitButton>
        <FormMessage ok={state.ok} message={state.message} />
      </div>
    </form>
  );
}
