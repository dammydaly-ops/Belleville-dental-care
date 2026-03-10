import { useState, useEffect } from "react";
import { FaStar, FaCheckCircle } from "react-icons/fa";

const RatingSection = () => {
  const [reviews, setReviews] = useState([]);
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("");
  const [thankYou, setThankYou] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("visitorReviews") || "[]");
      setReviews(Array.isArray(stored) ? stored : []);
    } catch (err) {
      console.error("RatingSection load error", err);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selected < 1) return;

    const newReview = {
      rating: selected,
      comment: comment.trim(),
      date: new Date().toLocaleDateString(),
    };

    const updatedReviews = [...reviews, newReview];
    setReviews(updatedReviews);
    localStorage.setItem("visitorReviews", JSON.stringify(updatedReviews));

    setThankYou(true);
    setTimeout(() => setThankYou(false), 3000);
    setSelected(0);
    setHovered(0);
    setComment("");
  };

  const average =
    reviews.length > 0
      ? (
          reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : null;

  return (
    <section className="bg-[#071617] py-20 text-white">
      <div className="mx-auto max-w-3xl px-4">
        <div className="overflow-hidden rounded-4xl border border-white/10 bg-[#0b1c1d] shadow-xl">
          
          {/* Header */}
          <div className="border-b border-white/10 px-6 py-8 text-center md:px-10">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#00d8a0]">
              Patient Feedback
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              Rate Your Experience
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-gray-400 md:text-base">
              We value your feedback. Let us know how your visit went and help us
              continue improving our care.
            </p>
          </div>

          <div className="px-6 py-8 md:px-10 md:py-10">
            
            {/* Average Rating */}
            {average && (
              <div className="mb-8 rounded-2xl border border-[#00d8a0]/20 bg-[#071617] px-5 py-4 text-center">
                <p className="text-sm font-medium text-gray-400">
                  Average Rating
                </p>
                <div className="mt-2 flex items-center justify-center gap-2">
                  <span className="text-3xl font-bold text-white">
                    {average}
                  </span>
                  <FaStar className="text-[#00d8a0]" />
                </div>
                <p className="mt-1 text-sm text-gray-400">
                  Based on {reviews.length}{" "}
                  {reviews.length === 1 ? "review" : "reviews"}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Star Rating */}
              <div className="text-center">
                <p className="mb-4 text-sm font-medium text-gray-400">
                  Select a rating from 1 to 5 stars
                </p>

                <div className="flex justify-center gap-2 md:gap-3">
                  {[1, 2, 3, 4, 5].map((i) => {
                    const active = i <= (hovered || selected);

                    return (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setSelected(i)}
                        onMouseEnter={() => setHovered(i)}
                        onMouseLeave={() => setHovered(0)}
                        className={`rounded-full p-2 transition duration-200 ${
                          active
                            ? "scale-110 text-[#00d8a0]"
                            : "text-gray-600 hover:text-[#00d8a0]"
                        }`}
                      >
                        <FaStar className="h-8 w-8 md:h-10 md:w-10" />
                      </button>
                    );
                  })}
                </div>

                {selected > 0 && (
                  <p className="mt-4 text-sm font-medium text-gray-300">
                    You selected {selected} out of 5
                  </p>
                )}
              </div>

              {/* Comment Box */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Leave a comment
                </label>
                <textarea
                  rows="5"
                  placeholder="Tell us about your experience..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full rounded-2xl border border-white/10 bg-[#071617] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00d8a0] focus:ring-2 focus:ring-[#00d8a0]/30"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={selected < 1}
                className="w-full rounded-xl bg-[#00d8a0] px-6 py-3 text-sm font-semibold text-[#071617] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
              >
                Submit Rating
              </button>
            </form>

            {/* Thank You Message */}
            {thankYou && (
              <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-[#00d8a0]/30 bg-[#071617] px-4 py-3 text-sm font-medium text-[#00d8a0]">
                <FaCheckCircle />
                Thanks for your feedback!
              </div>
            )}

            {/* Recent Reviews */}
            {reviews.length > 0 && (
              <div className="mt-10">
                <h3 className="mb-4 text-xl font-semibold text-white">
                  Recent Feedback
                </h3>

                <div className="space-y-4">
                  {reviews
                    .slice()
                    .reverse()
                    .slice(0, 3)
                    .map((review, index) => (
                      <div
                        key={index}
                        className="rounded-2xl border border-white/10 bg-[#071617] p-4"
                      >
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <FaStar
                                key={star}
                                className={
                                  star <= review.rating
                                    ? "text-[#00d8a0]"
                                    : "text-gray-600"
                                }
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">
                            {review.date}
                          </span>
                        </div>

                        <p className="text-sm leading-6 text-gray-300">
                          {review.comment || "No comment provided."}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default RatingSection;