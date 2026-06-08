import {
  type ChangeEvent,
  useState,
} from "react";

import {
  FaCloudUploadAlt,
} from "react-icons/fa";

interface FileUploadProps {
  onChange?: (
    file: File | null
  ) => void;
}

export default function FileUpload({
  onChange,
}: FileUploadProps) {
  const [preview, setPreview] =
    useState<string | null>(
      null
    );

  const handleChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      e.target.files?.[0];

    if (!file) return;

    setPreview(
      URL.createObjectURL(file)
    );

    onChange?.(file);
  };

  return (
    <label
      className="
        flex
        min-h-60
        cursor-pointer
        flex-col
        items-center
        justify-center

        rounded-3xl

        border-2
        border-dashed
        border-slate-300

        bg-slate-50

        transition

        hover:border-lime-400
        hover:bg-lime-50
      "
    >
      <input
        type="file"
        accept="image/*"
        hidden
        onChange={handleChange}
      />

      {preview ? (
        <img
          src={preview}
          alt="Preview"
          className="
            h-full
            max-h-65
            w-full
            rounded-3xl
            object-cover
          "
        />
      ) : (
        <>
          <FaCloudUploadAlt
            size={48}
            className="text-lime-500"
          />

          <h3 className="mt-4 font-semibold">
            Upload Image
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            JPG, PNG up to 5MB
          </p>
        </>
      )}
    </label>
  );
}