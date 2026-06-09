import { FormField, Input, Select, Textarea } from "@/components/ui";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { TeammatesFormData } from "@/lib/validations/community/teammates.schema";

interface Props {
  register: UseFormRegister<TeammatesFormData>;

  errors: FieldErrors<TeammatesFormData>;
}

export default function FindTeammatesForm({ register, errors }: Props) {
  return (
    <>
      <FormField label="Sport" required>
        <Select {...register("sport")}>
          <option value="">Select sport</option>

          <option value="basketball">Basketball</option>

          <option value="futsal">Futsal</option>

          <option value="padel">Padel</option>
        </Select>
        {errors.sport && (
          <p className="mt-2 text-sm text-red-500">{errors.sport.message}</p>
        )}
      </FormField>

      <FormField label="Location" required>
        <Input placeholder="Tangerang" {...register("location")} />
        {errors.location && (
          <p className="mt-2 text-sm text-red-500">{errors.location.message}</p>
        )}
      </FormField>

      <FormField label="Players Needed" required>
        <Input type="number" placeholder="2" {...register("playersNeeded", {valueAsNumber: true})} />
        {errors.playersNeeded && (
          <p className="mt-2 text-sm text-red-500">
            {errors.playersNeeded.message}
          </p>
        )}
      </FormField>

      <FormField label="Description" required>
        <Textarea
          rows={6}
          placeholder="Describe your match requirements..."
          {...register("description")}
        />
        {errors.description && (
          <p className="mt-2 text-sm text-red-500">
            {errors.description.message}
          </p>
        )}
      </FormField>
    </>
  );
}
