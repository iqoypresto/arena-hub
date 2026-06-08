import {
  FormField,
  Select,
  Textarea,
  FileUpload,
} from "@/components/ui";

export default function ExperienceForm() {
  return (
    <>
      <FormField
        label="Cover Image"
        required
      >
        <FileUpload />
      </FormField>

      <FormField
        label="Sport Category"
        required
      >
        <Select>
          <option value="">
            Select category
          </option>

          <option value="Basketball">
            Basketball
          </option>

          <option value="Futsal">
            Futsal
          </option>

          <option value="Padel">
            Padel
          </option>

          <option value="Badminton">
            Badminton
          </option>
        </Select>
      </FormField>

      <FormField
        label="Caption"
        required
      >
        <Textarea
          rows={6}
          placeholder="
            Tell everyone about your experience...
          "
        />
      </FormField>
    </>
  );
}