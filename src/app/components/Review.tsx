"use client";
import React, { useEffect, useState } from "react";
import { FaRegStar, FaStar } from "react-icons/fa";

/* ================= TYPES ================= */

interface Review {
  id: string;
  name: string;
  message: string;
  rating: number;
  date: Date;
}

interface ReviewFromAPI {
  _id?: string;
  name: string;
  message: string;
  rating: number;
  createdAt?: string;
}

interface ReviewsResponse {
  success: boolean;
  data: ReviewFromAPI[];
}

/* ================= COMPONENT ================= */

const Reviews = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [tab, setTab] = useState<"give" | "view">("give");
  const [visibleCount, setVisibleCount] = useState(5);

  /* ---------- ADD REVIEW ---------- */

  const addReview = async (name: string, message: string, rating: number) => {
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, message, rating }),
    });

    if (!res.ok) {
      alert("Error submitting review");
      return;
    }

    const saved = await res.json();

    if (!saved.success) {
      alert("Failed to save review");
      return;
    }

    const newReview: Review = {
      id: saved.data._id?.toString() || Date.now().toString(),
      name,
      message,
      rating,
      date: new Date(saved.data.createdAt ?? new Date()),
    };

    // functional update (avoids stale state)
    setReviews((prev) => [newReview, ...prev]);
    setTab("view");
  };

  /* ---------- FETCH REVIEWS ---------- */

  useEffect(() => {
    if (tab !== "view") return;

    const fetchReviews = async () => {
      try {
        const res = await fetch("/api/reviews");
        const data: ReviewsResponse = await res.json();

        if (!data.success) {
          alert("Failed to load reviews");
          return;
        }

        const formatted: Review[] = data.data.map((review) => ({
          id: review._id?.toString() || Date.now().toString(),
          name: review.name,
          message: review.message,
          rating: review.rating,
          date: new Date(review.createdAt ?? new Date()),
        }));

        setReviews(formatted);
      } catch {
        alert("Failed to load reviews");
      }
    };

    fetchReviews();
  }, [tab]);

  const handleShowMore = () => setVisibleCount((prev) => prev + 5);

  return (
    <section
      id="reviews"
      className="relative min-h-screen flex items-center justify-center px-4 bg-[#071c2c] overflow-hidden scroll-mt-32"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[160px]" />
      </div>

      <div className="relative z-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.6)] p-8 md:p-12 w-full max-w-4xl">
        {/* Tabs */}
        <div className="flex justify-center gap-6 mb-8">
          {["give", "view"].map((type) => (
            <button
              key={type}
              onClick={() => setTab(type as "give" | "view")}
              className={`px-6 py-2 rounded-full transition-all ${
                tab === type
                  ? "bg-emerald-600 text-white shadow"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {type === "give" ? "Give Review" : "View Reviews"}
            </button>
          ))}
        </div>

        {tab === "give" && <GiveReviewForm onSubmit={addReview} />}
        {tab === "view" && (
          <ReviewList
            reviews={reviews}
            visibleCount={visibleCount}
            onShowMore={handleShowMore}
            setVisibleCount={setVisibleCount}
          />
        )}
      </div>
    </section>
  );
};

/* ================= GIVE FORM ================= */

const GiveReviewForm = ({
  onSubmit,
}: {
  onSubmit: (name: string, message: string, rating: number) => void;
}) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message || rating === 0) return;

    onSubmit(name, message, rating);
    setName("");
    setMessage("");
    setRating(0);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your Name"
        className="w-full px-4 py-3 rounded-md bg-white text-gray-700 border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
        required
      />

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
        placeholder="Your Review"
        className="w-full px-4 py-3 rounded-md bg-white text-gray-700 border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
        required
      />

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-white">Rating:</span>
        <StarRating rating={rating} onRate={setRating} editable />
      </div>

      <button
        type="submit"
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-md transition"
      >
        Submit Review
      </button>
    </form>
  );
};

/* ================= REVIEW LIST ================= */

const ReviewList = ({
  reviews,
  visibleCount,
  onShowMore,
  setVisibleCount,
}: {
  reviews: Review[];
  visibleCount: number;
  onShowMore: () => void;
  setVisibleCount: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const INITIAL_COUNT = 5;
  const [showMoreClicked, setShowMoreClicked] = useState(false);

  if (reviews.length === 0)
    return <p className="text-center text-gray-400">No reviews yet 😟</p>;

  const visibleReviews = reviews.slice(0, visibleCount);

  return (
    <div className="max-w-xl mx-auto">
      <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
        {visibleReviews.map((review) => (
          <div
            key={review.id}
            className="bg-white/10 border border-white/10 rounded-lg shadow p-5"
          >
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-semibold text-lg text-white">
                {review.name}
              </h4>
              <span className="text-xs text-gray-400">
                {review.date.toLocaleDateString()}
              </span>
            </div>
            <StarRating rating={review.rating} />
            <p className="text-gray-300 mt-2">{review.message}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-4">
        {visibleCount < reviews.length && (
          <button
            onClick={() => {
              onShowMore();
              setShowMoreClicked(true);
            }}
            className="text-emerald-400 hover:underline"
          >
            Show more reviews...
          </button>
        )}

        {visibleCount > INITIAL_COUNT && showMoreClicked && (
          <button
            onClick={() => {
              setVisibleCount(INITIAL_COUNT);
              setShowMoreClicked(false);
            }}
            className="ml-4 text-red-400 hover:underline"
          >
            Show less
          </button>
        )}
      </div>
    </div>
  );
};

/* ================= STAR RATING ================= */

const StarRating = ({
  rating,
  onRate,
  editable = false,
}: {
  rating: number;
  onRate?: (value: number) => void;
  editable?: boolean;
}) => {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const StarIcon = star <= rating ? FaStar : FaRegStar;

        return (
          <StarIcon
            key={star}
            onClick={() => editable && onRate?.(star)}
            className={`w-6 h-6 text-yellow-400 ${
              editable ? "cursor-pointer hover:scale-110 transition" : ""
            }`}
          />
        );
      })}
    </div>
  );
};

export default Reviews;
