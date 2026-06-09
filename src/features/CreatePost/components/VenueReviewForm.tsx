import { FormField, Select, Textarea, FileUpload } from "@/components/ui";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { VenueReviewFormData } from "@/lib/validations/community/venueReview.schema";

interface Props {
  register: UseFormRegister<VenueReviewFormData>;

  errors: FieldErrors<VenueReviewFormData>;
  onImageChange?: (
  file: File | null
) => void;
}

export default function VenueReviewForm({ register, errors, onImageChange }: Props) {
  return (
    <>
      <FormField label="Venue" required>
        <Select {...register("venueId")}>
          <option value="">Select venue</option>

          <option value="arena-bakset">Arena Basket</option>

          <option value="padel-house">Padel House</option>
        </Select>
        {errors.venueId && (
          <p className="mt-2 text-sm text-red-500">{errors.venueId.message}</p>
        )}
      </FormField>

      <FormField label="Rating" required>
        <Select {...register("rating", {valueAsNumber: true})}>
          <option value="">Select Rating</option>
          <option value="1">1 Star</option>

          <option value="2">2 Stars</option>

          <option value="3">3 Stars</option>

          <option value="4">4 Stars</option>

          <option value="5">5 Stars</option>
        </Select>
        {errors.rating && (
          <p className="mt-2 text-sm text-red-500">{errors.rating.message}</p>
        )}
      </FormField>

      <FormField label="Review Image">
        <FileUpload onChange={onImageChange} />
      </FormField>

      <FormField label="Review" required>
        <Textarea
          rows={6}
          placeholder="Share your experience..."
          {...register("review")}
        />
        {errors.review && (
          <p className="mt-2 text-sm text-red-500">{errors.review.message}</p>
        )}
      </FormField>
    </>
  );
}
