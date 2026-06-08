interface Props {
  images: string[];
}

export default function VenueGallery({
  images,
}: Props) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <img
        src={images[0]}
        alt=""
        className="
          h-100
          w-full
          rounded-3xl
          object-cover
          lg:col-span-2
        "
      />

      <div className="space-y-4">
        {images.slice(1, 3).map((image) => (
          <img
            key={image}
            src={image}
            alt=""
            className="
              h-48
              w-full
              rounded-3xl
              object-cover
            "
          />
        ))}
      </div>
    </div>
  );
}