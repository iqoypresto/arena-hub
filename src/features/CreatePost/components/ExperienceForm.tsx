import { FormField, Select, Textarea, FileUpload } from "@/components/ui";

import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { ExperienceFormData } from "@/lib/validations/community/experience.schema";

interface Props {
  register: UseFormRegister<ExperienceFormData>;

  errors: FieldErrors<ExperienceFormData>;

  onImageChange?: (file: File | null) => void;
}
export default function ExperienceForm({
  register,
  errors,
  onImageChange,
}: Props) {
  return (
    <>
      <FormField label="Cover Image" required>
        <FileUpload onChange={onImageChange} />
      </FormField>

      <FormField label="Sport Category" required>
        <Select {...register("category")}>
          <option value="">Select category</option>

          <option value="Basketball">Basketball</option>

          <option value="Futsal">Futsal</option>

          <option value="Padel">Padel</option>

          <option value="Badminton">Badminton</option>
        </Select>
        {errors.category && (
          <p className="mt-2 text-sm text-red-500">{errors.category.message}</p>
        )}
      </FormField>

      <FormField label="Caption" required>
        <Textarea
          rows={6}
          placeholder="Tell everyone about your experience..."
          {...register("caption")}
        />
        {errors.caption && (
          <p className="mt-2 text-sm text-red-500">{errors.caption.message}</p>
        )}
      </FormField>
    </>
  );
}
