import {
  FormField,
  Select,
  Textarea,
  FileUpload,
} from "@/components/ui";

export default function VenueReviewForm() {
  return (
    <>
      <FormField
        label="Venue"
        required
      >
        <Select>
          <option>
            Select venue
          </option>

          <option>
            Arena Basket
          </option>

          <option>
            Padel House
          </option>
        </Select>
      </FormField>

      <FormField
        label="Rating"
        required
      >
        <Select>
          <option>
            1 Star
          </option>

          <option>
            2 Stars
          </option>

          <option>
            3 Stars
          </option>

          <option>
            4 Stars
          </option>

          <option>
            5 Stars
          </option>
        </Select>
      </FormField>

      <FormField
        label="Review Image"
      >
        <FileUpload />
      </FormField>

      <FormField
        label="Review"
        required
      >
        <Textarea
          rows={6}
          placeholder="
            Share your experience...
          "
        />
      </FormField>
    </>
  );
}