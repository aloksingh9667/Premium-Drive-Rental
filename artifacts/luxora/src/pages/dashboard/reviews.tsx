import { useState } from "react";
import { Star, Calendar, Edit2, Trash2, Plus, Check, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const MY_REVIEWS = [
  { id: 1, car: "Porsche 911 Carrera S", booking: "BK-2025-0241", date: "13 May 2025", rating: 5, img: "https://images.unsplash.com/photo-1503376713175-1082c3c973a9?w=400&h=260&fit=crop&q=80", text: "Absolutely incredible experience! The car was spotless, delivered on time, and the driving experience was beyond words. Luxora's service is top-notch. Will definitely book again.", helpful: 12, edited: false },
  { id: 2, car: "Tesla Model 3", booking: "BK-2025-0299", date: "4 Jul 2025", rating: 4, img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=260&fit=crop&q=80", text: "Great electric car experience. Super quiet, fast, and smooth. Autopilot worked perfectly on the highway. Minor issue with the pickup time being 20 mins late, hence 4 stars.", helpful: 7, edited: true },
  { id: 3, car: "Mercedes C-Class", booking: "BK-2025-0188", date: "23 Mar 2025", rating: 5, img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=260&fit=crop&q=80", text: "Premium experience from start to finish. Luxora consistently delivers quality. The C-Class was immaculate and the Mumbai roads felt amazing in it.", helpful: 9, edited: false },
];

const PENDING_REVIEWS = [
  { id: 101, car: "BMW X5", booking: "BK-2025-0387", date: "13 Sep 2025", img: "https://images.unsplash.com/photo-1555353540-64fd1b6228fa?w=400&h=260&fit=crop&q=80" },
];

function StarRating({ value, onChange }: { value: number; onChange?: (n: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          type="button"
          onClick={() => onChange?.(n)}
          onMouseEnter={() => onChange && setHover(n)}
          onMouseLeave={() => onChange && setHover(0)}
          className={`transition-transform ${onChange ? "hover:scale-110 cursor-pointer" : "cursor-default"}`}
          disabled={!onChange}
        >
          <Star className={`w-5 h-5 ${(hover || value) >= n ? "fill-primary text-primary" : "text-muted-foreground/30"}`} />
        </button>
      ))}
    </div>
  );
}

const RATING_LABELS = ["", "Poor", "Fair", "Good", "Great", "Excellent!"];

// ── Edit Review Modal ──────────────────────────────────────────────────────────
type EditReviewModalProps = {
  open: boolean;
  onClose: () => void;
  review: typeof MY_REVIEWS[0];
  onSave: (id: number, text: string, rating: number) => Promise<void>;
};
function EditReviewModal({ open, onClose, review, onSave }: EditReviewModalProps) {
  const [text, setText] = useState(review.text);
  const [rating, setRating] = useState(review.rating);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!text.trim()) return;
    setSaving(true);
    await onSave(review.id, text, rating);
    setSaving(false);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={v => !v && onClose()}>
      <DialogContent className="sm:max-w-lg w-[calc(100vw-2rem)] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">Edit Review</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl">
            <img src={review.img} alt={review.car}
              className="w-14 h-10 object-cover rounded-lg shrink-0" referrerPolicy="no-referrer" />
            <div>
              <p className="font-semibold text-sm">{review.car}</p>
              <p className="text-xs text-muted-foreground">{review.booking} · {review.date}</p>
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Your Rating</Label>
            <div className="flex items-center gap-3">
              <StarRating value={rating} onChange={setRating} />
              <span className="text-sm font-bold text-primary">{RATING_LABELS[rating]}</span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="edit-review-text" className="text-sm font-semibold">Your Review</Label>
            <Textarea
              id="edit-review-text"
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Share your experience..."
              className="min-h-[120px] rounded-xl resize-none"
            />
            <p className="text-xs text-muted-foreground text-right">{text.length}/500</p>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} className="rounded-xl" disabled={saving}>Cancel</Button>
          <Button
            onClick={handleSave}
            disabled={!text.trim() || saving}
            className="bg-primary text-primary-foreground rounded-xl px-6"
          >
            {saving ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving…</> : <><Check className="w-4 h-4 mr-2" /> Save Review</>}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ── New Review Modal ───────────────────────────────────────────────────────────
type NewReviewModalProps = {
  open: boolean;
  onClose: () => void;
  pending: typeof PENDING_REVIEWS[0];
  onSubmit: (rating: number, text: string) => Promise<void>;
};
function NewReviewModal({ open, onClose, pending, onSubmit }: NewReviewModalProps) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async () => {
    if (!text.trim()) return;
    setSaving(true);
    await onSubmit(rating, text);
    setSaving(false);
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setText("");
      setRating(5);
      onClose();
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={v => !v && !saving && onClose()}>
      <DialogContent className="sm:max-w-lg w-[calc(100vw-2rem)] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl">Write a Review</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl">
            <img src={pending.img} alt={pending.car}
              className="w-14 h-10 object-cover rounded-lg shrink-0" referrerPolicy="no-referrer" />
            <div>
              <p className="font-semibold text-sm">{pending.car}</p>
              <p className="text-xs text-muted-foreground">{pending.booking} · Returned {pending.date}</p>
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-sm font-semibold">How was your experience?</Label>
            <div className="flex items-center gap-3">
              <StarRating value={rating} onChange={setRating} />
              <span className="text-sm font-bold text-primary">{RATING_LABELS[rating]}</span>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-review-text" className="text-sm font-semibold">Tell others about your drive</Label>
            <Textarea
              id="new-review-text"
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="Share your honest experience with this car and Luxora's service..."
              className="min-h-[120px] rounded-xl resize-none"
            />
            <p className="text-xs text-muted-foreground text-right">{text.length}/500</p>
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} className="rounded-xl" disabled={saving}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            disabled={!text.trim() || saving || done}
            className="bg-primary text-primary-foreground rounded-xl px-6"
          >
            {done ? <><Check className="w-4 h-4 mr-2" /> Submitted!</> :
             saving ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting…</> :
             <><Star className="w-4 h-4 mr-2" /> Submit Review</>}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ── Delete Confirm ─────────────────────────────────────────────────────────────
type DeleteDialogProps = {
  open: boolean;
  carName: string;
  onClose: () => void;
  onConfirm: () => void;
};
function DeleteDialog({ open, carName, onClose, onConfirm }: DeleteDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={v => !v && onClose()}>
      <AlertDialogContent className="rounded-2xl w-[calc(100vw-2rem)] sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-serif text-xl">Delete Review?</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete your review for <span className="font-semibold text-foreground">{carName}</span>? This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2">
          <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-white hover:bg-destructive/90 rounded-xl"
          >
            <Trash2 className="w-4 h-4 mr-2" /> Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function ReviewsPage() {
  const [reviews, setReviews] = useState(MY_REVIEWS);
  const [pendingList, setPendingList] = useState(PENDING_REVIEWS);

  // Edit modal
  const [editReview, setEditReview] = useState<typeof MY_REVIEWS[0] | null>(null);

  // New review modal
  const [newReviewFor, setNewReviewFor] = useState<typeof PENDING_REVIEWS[0] | null>(null);

  // Delete confirm
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const deleteTarget = reviews.find(r => r.id === deleteId);

  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : "0";

  const handleSaveEdit = async (id: number, text: string, rating: number) => {
    // Simulate API call
    await new Promise(r => setTimeout(r, 600));
    setReviews(p => p.map(r => r.id === id ? { ...r, text, rating, edited: true } : r));
  };

  const handleSubmitNew = async (rating: number, text: string) => {
    await new Promise(r => setTimeout(r, 600));
    if (!newReviewFor) return;
    const newR = {
      id: Date.now(),
      car: newReviewFor.car,
      booking: newReviewFor.booking,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      rating,
      img: newReviewFor.img,
      text,
      helpful: 0,
      edited: false,
    };
    setReviews(p => [newR, ...p]);
    setPendingList(p => p.filter(x => x.id !== newReviewFor.id));
  };

  const handleDelete = () => {
    if (deleteId) {
      setReviews(p => p.filter(r => r.id !== deleteId));
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6 pb-10">

      {/* Modals */}
      {editReview && (
        <EditReviewModal
          open={!!editReview}
          onClose={() => setEditReview(null)}
          review={editReview}
          onSave={handleSaveEdit}
        />
      )}
      {newReviewFor && (
        <NewReviewModal
          open={!!newReviewFor}
          onClose={() => setNewReviewFor(null)}
          pending={newReviewFor}
          onSubmit={handleSubmitNew}
        />
      )}
      <DeleteDialog
        open={!!deleteId}
        carName={deleteTarget?.car ?? ""}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
      />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
          <p className="font-mono text-4xl font-black text-foreground mb-1">{pendingList.length}</p>
          <p className="text-sm font-medium text-muted-foreground">Pending Reviews</p>
        </div>
      </div>

      {/* Pending Reviews */}
      {pendingList.length > 0 && (
        <div>
          <h2 className="font-serif text-lg font-bold text-foreground mb-3">Awaiting Your Review</h2>
          <div className="space-y-3">
            {pendingList.map(p => (
              <div key={p.id} className="bg-white rounded-2xl border border-primary/30 shadow-sm overflow-hidden">
                <div className="flex flex-col sm:flex-row">
                  <div className="h-36 sm:w-48 sm:h-auto overflow-hidden shrink-0">
                    <img src={p.img} alt={p.car} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1">Rate Your Drive</p>
                      <h3 className="font-serif font-bold text-lg text-foreground">{p.car}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                        <Calendar className="w-3.5 h-3.5" /> Returned {p.date} · {p.booking}
                      </p>
                    </div>
                    <Button
                      onClick={() => setNewReviewFor(p)}
                      className="bg-primary hover:bg-accent text-primary-foreground rounded-xl px-6 h-11 font-bold shrink-0"
                    >
                      <Star className="w-4 h-4 mr-2" /> Write Review
                    </Button>
                  </div>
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
          <div className="bg-white rounded-2xl border border-border p-12 sm:p-16 text-center shadow-sm">
            <Star className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold text-foreground mb-2">No reviews yet</h3>
            <p className="text-muted-foreground text-sm">Share your experience after each rental</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map(r => (
              <div key={r.id} className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden group">
                <div className="flex flex-col sm:flex-row">
                  {/* Car Image */}
                  <div className="h-36 sm:w-48 sm:h-auto overflow-hidden shrink-0">
                    <img src={r.img} alt={r.car} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  {/* Content */}
                  <div className="p-4 sm:p-5 flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="min-w-0">
                        <h3 className="font-serif font-bold text-base text-foreground truncate">{r.car}</h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                          <Calendar className="w-3 h-3" /> {r.date} · {r.booking}
                          {r.edited && <span className="text-muted-foreground italic">(edited)</span>}
                        </p>
                      </div>
                      {/* Actions */}
                      <div className="flex items-center gap-1 shrink-0">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditReview(r)}
                          className="h-8 w-8 p-0 rounded-xl border-border hover:border-primary hover:text-primary"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setDeleteId(r.id)}
                          className="h-8 w-8 p-0 rounded-xl border-border hover:border-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <StarRating value={r.rating} />
                      <span className="text-sm font-bold text-primary">{RATING_LABELS[r.rating]}</span>
                    </div>

                    <p className="text-sm text-foreground/80 leading-relaxed line-clamp-3">{r.text}</p>

                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-xs text-muted-foreground">
                        {r.helpful} people found this helpful
                      </span>
                    </div>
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
