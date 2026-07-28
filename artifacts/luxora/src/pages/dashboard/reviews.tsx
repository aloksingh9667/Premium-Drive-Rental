import { useState } from "react";
import { Star, Car, Calendar, Edit2, Trash2, Plus, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "wouter";

const MY_REVIEWS = [
  { id: 1, car: "Porsche 911 Carrera S", booking: "BK-2401", date: "16 Aug 2024", rating: 5, img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=200&h=130&fit=crop&q=80", text: "Absolutely incredible experience! The car was spotless, delivered on time, and the driving experience was beyond words. Luxora's service is top-notch. Will definitely book again.", helpful: 12, edited: false },
  { id: 2, car: "Tesla Model 3", booking: "BK-2365", date: "8 Jul 2024", rating: 4, img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=200&h=130&fit=crop&q=80", text: "Great electric car experience. Super quiet, fast, and smooth. Autopilot worked perfectly on the highway. Minor issue with the pickup time being 20 mins late, hence 4 stars.", helpful: 7, edited: true },
  { id: 3, car: "Mercedes C-Class", booking: "BK-2299", date: "13 May 2024", rating: 5, img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=200&h=130&fit=crop&q=80", text: "Premium experience from start to finish. Luxora consistently delivers quality. The C-Class was immaculate and the Pune roads felt amazing in it.", helpful: 9, edited: false },
];

const PENDING_REVIEWS = [
  { id: 1, car: "BMW X5", booking: "BK-2387", date: "1 Sep 2024", img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=200&h=130&fit=crop&q=80" },
];

function StarRating({ value, onChange }: { value: number; onChange?: (n: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(n => (
        <button
          key={n}
          type="button"
          onClick={() => onChange?.(n)}
          onMouseEnter={() => onChange && setHover(n)}
          onMouseLeave={() => onChange && setHover(0)}
          className="transition-transform hover:scale-110"
          disabled={!onChange}
        >
          <Star className={`w-5 h-5 ${(hover || value) >= n ? "fill-primary text-primary" : "text-muted-foreground/30"}`} />
        </button>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(MY_REVIEWS);
  const [editId, setEditId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");
  const [editRating, setEditRating] = useState(5);
  const [showNewReview, setShowNewReview] = useState<number | null>(null);
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const startEdit = (r: typeof MY_REVIEWS[0]) => {
    setEditId(r.id);
    setEditText(r.text);
    setEditRating(r.rating);
  };

  const saveEdit = (id: number) => {
    setReviews(p => p.map(r => r.id === id ? { ...r, text: editText, rating: editRating, edited: true } : r));
    setEditId(null);
  };

  const deleteReview = (id: number) => setReviews(p => p.filter(r => r.id !== id));

  const submitNew = () => {
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowNewReview(null);
      setNewText("");
      setNewRating(5);
    }, 2000);
  };

  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : "0";

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-foreground">My Reviews</h1>
          <p className="text-muted-foreground mt-1 text-sm">Rate and review your rental experiences</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-border shadow-sm p-5 text-center">
          <p className="font-mono text-4xl font-black text-primary mb-1">{avgRating}</p>
          <div className="flex justify-center mb-1">
            <StarRating value={Math.round(Number(avgRating))} />
          </div>
          <p className="text-xs text-muted-foreground">Average Rating</p>
        </div>
        <div className="bg-white rounded-2xl border border-border shadow-sm p-5 text-center">
          <p className="font-mono text-4xl font-black text-foreground mb-1">{reviews.length}</p>
          <p className="text-sm font-medium text-muted-foreground">Reviews Written</p>
        </div>
        <div className="bg-white rounded-2xl border border-border shadow-sm p-5 text-center">
          <p className="font-mono text-4xl font-black text-foreground mb-1">{PENDING_REVIEWS.length}</p>
          <p className="text-sm font-medium text-muted-foreground">Pending Reviews</p>
        </div>
      </div>

      {/* Pending Reviews */}
      {PENDING_REVIEWS.length > 0 && (
        <div>
          <h2 className="font-serif text-lg font-bold text-foreground mb-3">Awaiting Your Review</h2>
          <div className="space-y-3">
            {PENDING_REVIEWS.map(p => (
              <div key={p.id}>
                <div className="bg-white rounded-2xl border border-primary/30 bg-primary/5 shadow-sm overflow-hidden">
                  <div className="flex flex-col md:flex-row">
                    <div className="h-36 md:w-48 md:h-auto overflow-hidden shrink-0">
                      <img src={p.img} alt={p.car} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1">Rate Your Drive</p>
                        <h3 className="font-serif font-bold text-lg text-foreground">{p.car}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                          <Calendar className="w-3.5 h-3.5" /> Returned {p.date} · {p.booking}
                        </p>
                      </div>
                      <Button onClick={() => setShowNewReview(p.id)} className="bg-primary hover:bg-accent text-primary-foreground rounded-xl px-6 h-11 font-bold shrink-0">
                        <Star className="w-4 h-4 mr-2" /> Write Review
                      </Button>
                    </div>
                  </div>

                  {showNewReview === p.id && (
                    <div className="border-t border-primary/20 p-5 bg-white">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-sm text-foreground">Your Rating for {p.car}</h4>
                        <button onClick={() => setShowNewReview(null)} className="text-muted-foreground hover:text-foreground">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-3 mb-4">
                        <StarRating value={newRating} onChange={setNewRating} />
                        <span className="text-sm font-bold text-foreground">
                          {["", "Poor", "Fair", "Good", "Great", "Excellent!"][newRating]}
                        </span>
                      </div>
                      <Textarea
                        value={newText}
                        onChange={e => setNewText(e.target.value)}
                        placeholder="Tell others about your experience with this car and Luxora's service..."
                        className="min-h-[100px] rounded-xl resize-none mb-4"
                      />
                      <div className="flex gap-3">
                        <Button onClick={submitNew} disabled={!newText.trim()} className="bg-primary hover:bg-accent text-primary-foreground rounded-xl px-6 h-10 font-semibold">
                          {submitted ? <><Check className="w-4 h-4 mr-2" /> Submitted!</> : "Submit Review"}
                        </Button>
                        <Button variant="outline" onClick={() => setShowNewReview(null)} className="rounded-xl h-10 border-border">Cancel</Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* My Reviews */}
      <div>
        <h2 className="font-serif text-lg font-bold text-foreground mb-3">My Reviews ({reviews.length})</h2>
        {reviews.length === 0 ? (
          <div className="bg-white rounded-2xl border border-border p-16 text-center shadow-sm">
            <Star className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-foreground mb-2">No reviews yet</h3>
            <p className="text-muted-foreground text-sm mb-6">Share your experience after each rental to help other drivers</p>
            <Button asChild className="bg-primary hover:bg-accent text-primary-foreground rounded-xl">
              <Link href="/bookings">View Completed Bookings</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map(r => (
              <div key={r.id} className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  <div className="h-36 md:w-48 md:h-auto overflow-hidden shrink-0">
                    <img src={r.img} alt={r.car} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-5 flex-1">
                    {editId === r.id ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <StarRating value={editRating} onChange={setEditRating} />
                        </div>
                        <Textarea
                          value={editText}
                          onChange={e => setEditText(e.target.value)}
                          className="min-h-[90px] rounded-xl resize-none text-sm"
                        />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={() => saveEdit(r.id)} className="bg-primary hover:bg-accent text-primary-foreground rounded-xl h-9 px-5 font-semibold">
                            <Check className="w-3.5 h-3.5 mr-1.5" /> Save
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setEditId(null)} className="rounded-xl h-9 border-border">
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div>
                            <h3 className="font-serif font-bold text-base text-foreground">{r.car}</h3>
                            <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                              <Car className="w-3 h-3" /> {r.booking} · <Calendar className="w-3 h-3" /> {r.date}
                            </p>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <button onClick={() => startEdit(r)} className="text-muted-foreground hover:text-primary transition-colors p-1">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => deleteReview(r.id)} className="text-muted-foreground hover:text-destructive transition-colors p-1">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mb-3">
                          <StarRating value={r.rating} />
                          {r.edited && <span className="text-[10px] text-muted-foreground">(edited)</span>}
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
                        <p className="text-xs text-muted-foreground mt-3">{r.helpful} people found this helpful</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
