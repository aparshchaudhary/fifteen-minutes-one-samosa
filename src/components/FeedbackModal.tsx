import React, { useState } from 'react';
import { Star, X, CheckCircle, ThumbsUp, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useOrder } from '../context/OrderContext';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId?: string;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose, orderId }) => {
  const { currentOrder, submitFeedback } = useOrder();
  const targetOrder = currentOrder;
  const targetId = orderId || targetOrder?.id;

  const [rating, setRating] = useState<number>(targetOrder?.feedback?.rating || 5);
  const [comment, setComment] = useState<string>(targetOrder?.feedback?.comment || '');
  const [selectedTags, setSelectedTags] = useState<string[]>(
    targetOrder?.feedback?.tags || ['⚡ Fast Pickup', '🔥 Hot & Fresh']
  );
  const [submitted, setSubmitted] = useState<boolean>(false);

  if (!isOpen) return null;

  const tags = [
    '⚡ Fast Pickup',
    '🔥 Hot & Fresh',
    '👌 Friendly Staff',
    '🎯 Accurate Token',
    '⏱️ Saved Break Time',
    '🥟 Crispy Samosa'
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (targetId) {
      submitFeedback(targetId, rating, comment, selectedTags);
    }
    setSubmitted(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl border border-purple-100 relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Feedback Saved!</h3>
            <p className="text-xs text-slate-600">
              Thank you! Your rating is recorded and helps LPU Canteen optimize break queues.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-center space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> Token #{targetOrder?.token || 'A128'}
              </span>
              <h3 className="text-xl font-bold text-slate-800">Rate Your Experience</h3>
              <p className="text-xs text-slate-500">
                How quick was your canteen pickup today?
              </p>
            </div>

            {/* Stars */}
            <div className="flex justify-center gap-2 py-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-110 transition-transform focus:outline-none"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-slate-200 fill-slate-50'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Tags */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700">What went well?</label>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                        active
                          ? 'bg-purple-600 text-white border-purple-600 font-medium'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-purple-300'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comment */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700">Written Feedback</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="E.g., Samosa was piping hot, picked up in under 60 seconds!"
                rows={2}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-purple-200 flex items-center justify-center gap-2"
            >
              <ThumbsUp className="w-4 h-4" /> Save Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
