import {
  FormField,
  Input,
  Select,
  Textarea,
} from "@/components/ui";

export default function FindTeammatesForm() {
  return (
    <>
      <FormField
        label="Sport"
        required
      >
        <Select>
          <option>
            Select sport
          </option>

          <option>
            Basketball
          </option>

          <option>
            Futsal
          </option>

          <option>
            Padel
          </option>
        </Select>
      </FormField>

      <FormField
        label="Location"
        required
      >
        <Input
          placeholder="
            Tangerang
          "
        />
      </FormField>

      <FormField
        label="Players Needed"
        required
      >
        <Input
          type="number"
          placeholder="2"
        />
      </FormField>

      <FormField
        label="Description"
        required
      >
        <Textarea
          rows={6}
          placeholder="
            Describe your match requirements...
          "
        />
      </FormField>
    </>
  );
}