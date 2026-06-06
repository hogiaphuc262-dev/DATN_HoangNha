import ReviewModels, { IReview } from '../models/Reviews/ReviewModels';

export const createReview = async (reviewData: Partial<IReview>): Promise<IReview> => {
  return await ReviewModels.create(reviewData);
};

export const getReviewById = async (id: string): Promise<IReview | null> => {
  return await ReviewModels.findById(id).populate('user_id').populate('product_id').populate('order_id');
};

export const getProductReviews = async (productId: string): Promise<IReview[]> => {
  return await ReviewModels.find({ product_id: productId, is_approved: true }).populate('user_id').sort({ created_at: -1 }).exec();
};

export const getProductAllReviews = async (productId: string): Promise<IReview[]> => {
  return await ReviewModels.find({ product_id: productId }).populate('user_id').sort({ created_at: -1 }).exec();
};

export const getUserReviews = async (userId: string): Promise<IReview[]> => {
  return await ReviewModels.find({ user_id: userId }).populate('product_id').sort({ created_at: -1 }).exec();
};

export const getPendingReviews = async (): Promise<IReview[]> => {
  return await ReviewModels.find({ is_approved: false }).populate('user_id').populate('product_id').sort({ created_at: 1 }).exec();
};

export const updateReview = async (id: string, data: Partial<IReview>): Promise<IReview | null> => {
  return await ReviewModels.findByIdAndUpdate(id, data, { new: true });
};

export const approveReview = async (id: string): Promise<IReview | null> => {
  return await ReviewModels.findByIdAndUpdate(id, { is_approved: true }, { new: true });
};

export const deleteReview = async (id: string): Promise<IReview | null> => {
  return await ReviewModels.findByIdAndDelete(id);
};

export const markHelpful = async (reviewId: string): Promise<IReview | null> => {
  return await ReviewModels.findByIdAndUpdate(
    reviewId,
    { $inc: { helpful_count: 1 } },
    { new: true }
  );
};

export const markUnhelpful = async (reviewId: string): Promise<IReview | null> => {
  return await ReviewModels.findByIdAndUpdate(
    reviewId,
    { $inc: { unhelpful_count: 1 } },
    { new: true }
  );
};

export const getProductRating = async (productId: string): Promise<any> => {
  const reviews = await ReviewModels.find({ product_id: productId, is_approved: true });
  if (reviews.length === 0) {
    return { average_rating: 0, total_reviews: 0 };
  }
  const sum = reviews.reduce((total, r) => total + r.rating, 0);
  return {
    average_rating: (sum / reviews.length).toFixed(1),
    total_reviews: reviews.length,
    rating_distribution: {
      5: reviews.filter(r => r.rating === 5).length,
      4: reviews.filter(r => r.rating === 4).length,
      3: reviews.filter(r => r.rating === 3).length,
      2: reviews.filter(r => r.rating === 2).length,
      1: reviews.filter(r => r.rating === 1).length
    }
  };
};
