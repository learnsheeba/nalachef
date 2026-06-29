import { useState, FormEvent } from "react";
import { Star, ThumbsUp, Plus, UserCheck, MessageSquarePlus } from "lucide-react";
import { Review, Recipe } from "../types";

interface ReviewsSectionProps {
  reviews: Review[];
  recipes: Recipe[];
  onAddReview: (review: Review) => void;
}

export default function ReviewsSection({ reviews, recipes, onAddReview }: ReviewsSectionProps) {
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [userName, setUserName] = useState("");
  const [userTitle, setUserTitle] = useState("");
  const [dishPrepared, setDishPrepared] = useState("Tuscan Sun Garlic Chicken");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);

  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});

  const handleLike = (reviewId: string) => {
    setLikedReviews(prev => ({
      ...prev,
      [reviewId]: !prev[reviewId]
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `custom-rev-${Date.now()}`,
      userName,
      userTitle: userTitle || "Gourmet Home Cook",
      rating,
      comment,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
      dishPrepared,
      date: "Just now",
      likes: 0
    };

    onAddReview(newReview);
    
    // reset form
    setUserName("");
    setUserTitle("");
    setComment("");
    setRating(5);
    setShowReviewForm(false);
    setShowSuccessBanner(true);
    setTimeout(() => setShowSuccessBanner(false), 4000);
  };

  return (
    <section id="reviews-section" className="py-20 bg-neutral-50 dark:bg-[#121214]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Success Alert Banner */}
        {showSuccessBanner && (
          <div className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl text-sm font-semibold flex items-center justify-between animate-fade-in">
            <span>🎉 Thank you! Your verified review has been published to the NalaChef community board.</span>
            <button onClick={() => setShowSuccessBanner(false)} className="text-xs uppercase hover:underline">Dismiss</button>
          </div>
        )}

        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div className="text-left space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-400 block">
              Verified Social Proof
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
              Approved by 150K+ Kitchen Masters.
            </h2>
            <p className="text-sm text-neutral-600 dark:text-zinc-400 max-w-xl">
              See how culinary enthusiasts and food writers utilize NalaChef's scaler, step timers, and AI pantries to create incredible food.
            </p>
          </div>

          <button
            onClick={() => setShowReviewForm(!showReviewForm)}
            className="px-6 py-3.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold rounded-2xl shadow-lg shadow-orange-500/20 transition-all flex items-center gap-2 cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4" />
            Write Verified Review
          </button>
        </div>

        {/* Aggregated Rating Stats bar */}
        <div className="mb-12 p-6 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/50 dark:border-neutral-800/50 grid grid-cols-1 md:grid-cols-3 gap-8 text-center items-center">
          <div className="space-y-1">
            <span className="text-5xl font-extrabold text-neutral-900 dark:text-white block font-mono">
              4.9
            </span>
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4.5 h-4.5 fill-orange-400 text-orange-400" />
              ))}
            </div>
            <span className="text-xs text-neutral-400 font-medium">Overall App Rating score</span>
          </div>

          <div className="space-y-2 text-left px-0 md:px-6 border-y md:border-y-0 md:border-x border-neutral-100 dark:border-neutral-800 py-6 md:py-0">
            {[
              { label: "5 Stars", percentage: "94%" },
              { label: "4 Stars", percentage: "5%" },
              { label: "3 Stars", percentage: "1%" }
            ].map((bar, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs">
                <span className="w-12 text-neutral-500 font-medium">{bar.label}</span>
                <div className="flex-1 h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-400 rounded-full" style={{ width: bar.percentage }} />
                </div>
                <span className="w-8 text-right text-neutral-500 font-bold">{bar.percentage}</span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            <span className="text-3xl font-extrabold text-neutral-900 dark:text-white block font-sans">
              99.2%
            </span>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
              Recommendation rate
            </span>
            <p className="text-[11px] text-neutral-400 leading-normal max-w-xs mx-auto">
              Based on cooking surveys of users who scaled ingredients and finished guided cooking steps.
            </p>
          </div>
        </div>

        {/* Write Review Form modal/drawer */}
        {showReviewForm && (
          <div className="mb-12 p-6 sm:p-8 bg-orange-50/5 dark:bg-neutral-900/80 rounded-3xl border border-orange-500/20 dark:border-neutral-800/80 text-left">
            <h3 className="text-xl font-extrabold text-neutral-900 dark:text-white mb-2">
              Share Your Kitchen Success
            </h3>
            <p className="text-xs text-neutral-500 mb-6">Your feedback helps continuous fine-tuning of the NalaChef recipe model weights.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-1.5">Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="e.g. Clara Sterling"
                    className="w-full px-4 py-3 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-1.5">Title / Tagline</label>
                  <input
                    type="text"
                    value={userTitle}
                    onChange={(e) => setUserTitle(e.target.value)}
                    placeholder="e.g. Baking Fanatic / Culinary Hobbyist"
                    className="w-full px-4 py-3 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-1.5">Dish Prepared</label>
                  <select
                    value={dishPrepared}
                    onChange={(e) => setDishPrepared(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer"
                  >
                    {recipes.map(r => (
                      <option key={r.title} value={r.title}>{r.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-1.5">Stars Rating</label>
                  <div className="flex items-center gap-1.5 py-2.5">
                    {[1, 2, 3, 4, 5].map(stars => (
                      <button
                        key={stars}
                        type="button"
                        onClick={() => setRating(stars)}
                        className="cursor-pointer"
                      >
                        <Star className={`w-6 h-6 ${stars <= rating ? 'fill-orange-400 text-orange-400' : 'text-neutral-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wide mb-1.5">Your Review Comment</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell us about ingredient scaling, AI helpers, taste profile, or timer experience..."
                  rows={4}
                  className="w-full px-4 py-3 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                  required
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl text-xs cursor-pointer shadow-lg shadow-orange-500/20"
                >
                  Submit Review
                </button>
                <button
                  type="button"
                  onClick={() => setShowReviewForm(false)}
                  className="px-6 py-3 border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Reviews Cards List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev) => {
            const hasLiked = !!likedReviews[rev.id];
            return (
              <div
                key={rev.id}
                className="p-8 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200/50 dark:border-neutral-800/50 shadow-md hover:shadow-lg transition-all flex flex-col justify-between text-left"
              >
                <div className="space-y-4">
                  
                  {/* Rating Stars */}
                  <div className="flex justify-between items-center">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < rev.rating ? "fill-orange-400 text-orange-400" : "text-neutral-200 dark:text-neutral-800"}`} 
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-neutral-400">{rev.date}</span>
                  </div>

                  {/* Comment */}
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  {/* Food Badge */}
                  <div className="flex items-center gap-1.5 text-[10px] text-neutral-500">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-ping" />
                    <span>Prepared: <strong>{rev.dishPrepared}</strong></span>
                  </div>

                </div>

                {/* Cook Author Block */}
                <div className="pt-6 border-t border-neutral-100 dark:border-neutral-800/60 mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.avatar}
                      alt={rev.userName}
                      className="w-10 h-10 object-cover rounded-full border border-orange-500/30"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-neutral-950 dark:text-white flex items-center gap-1">
                        {rev.userName}
                        <UserCheck className="w-3 h-3 text-emerald-500" title="Verified Chef User" />
                      </h4>
                      <p className="text-[10px] text-neutral-500">{rev.userTitle}</p>
                    </div>
                  </div>

                  {/* Likes button */}
                  <button
                    onClick={() => handleLike(rev.id)}
                    className={`flex items-center gap-1.5 py-1 px-2.5 rounded-lg border text-[10px] font-bold transition-all cursor-pointer ${
                      hasLiked
                        ? "bg-orange-500/10 border-orange-500/30 text-orange-400"
                        : "border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-850"
                    }`}
                  >
                    <ThumbsUp className={`w-3.5 h-3.5 ${hasLiked ? 'fill-orange-400 text-orange-400' : ''}`} />
                    <span>{rev.likes + (hasLiked ? 1 : 0)}</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
