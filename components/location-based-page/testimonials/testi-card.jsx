import StarRating from "./star-rating";

export default function TestimonialCard({ data }) {
  return (
    <div className="bg-primary rounded-3xl p-8 text-center w-full max-w-xl mx-auto">
      {data.img ? (
        <img
          src={data.img}
          alt={data.name}
          className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
        />
      ) : (
        <div className="w-20 h-20 rounded-full mx-auto mb-4 bg-primary flex items-center justify-center text-primary-light text-xl">
          {data.name[0]}
        </div>
      )}

      <h4 className="text-primary-light font-semibold text-lg">
        {data.name}
      </h4>

      <p className="text-muted text-sm mb-2">
        {data.property} · {data.location}
      </p>

      <StarRating rating={data.rating} />

      <p className="text-accent mt-4 leading-relaxed">
        “{data.review}”
      </p>
    </div>
  );
}
