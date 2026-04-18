"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProductRating = exports.markUnhelpful = exports.markHelpful = exports.deleteReview = exports.approveReview = exports.updateReview = exports.getPendingReviews = exports.getUserReviews = exports.getProductAllReviews = exports.getProductReviews = exports.getReviewById = exports.createReview = void 0;
const ReviewModels_1 = __importDefault(require("../models/Reviews/ReviewModels"));
const createReview = async (reviewData) => {
    return await ReviewModels_1.default.create(reviewData);
};
exports.createReview = createReview;
const getReviewById = async (id) => {
    return await ReviewModels_1.default.findById(id).populate('user_id').populate('product_id').populate('order_id');
};
exports.getReviewById = getReviewById;
const getProductReviews = async (productId) => {
    return await ReviewModels_1.default.find({ product_id: productId, is_approved: true }).populate('user_id').sort({ created_at: -1 }).exec();
};
exports.getProductReviews = getProductReviews;
const getProductAllReviews = async (productId) => {
    return await ReviewModels_1.default.find({ product_id: productId }).populate('user_id').sort({ created_at: -1 }).exec();
};
exports.getProductAllReviews = getProductAllReviews;
const getUserReviews = async (userId) => {
    return await ReviewModels_1.default.find({ user_id: userId }).populate('product_id').sort({ created_at: -1 }).exec();
};
exports.getUserReviews = getUserReviews;
const getPendingReviews = async () => {
    return await ReviewModels_1.default.find({ is_approved: false }).populate('user_id').populate('product_id').sort({ created_at: 1 }).exec();
};
exports.getPendingReviews = getPendingReviews;
const updateReview = async (id, data) => {
    return await ReviewModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateReview = updateReview;
const approveReview = async (id) => {
    return await ReviewModels_1.default.findByIdAndUpdate(id, { is_approved: true }, { new: true });
};
exports.approveReview = approveReview;
const deleteReview = async (id) => {
    return await ReviewModels_1.default.findByIdAndDelete(id);
};
exports.deleteReview = deleteReview;
const markHelpful = async (reviewId) => {
    return await ReviewModels_1.default.findByIdAndUpdate(reviewId, { $inc: { helpful_count: 1 } }, { new: true });
};
exports.markHelpful = markHelpful;
const markUnhelpful = async (reviewId) => {
    return await ReviewModels_1.default.findByIdAndUpdate(reviewId, { $inc: { unhelpful_count: 1 } }, { new: true });
};
exports.markUnhelpful = markUnhelpful;
const getProductRating = async (productId) => {
    const reviews = await ReviewModels_1.default.find({ product_id: productId, is_approved: true });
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
exports.getProductRating = getProductRating;
//# sourceMappingURL=ReviewService.js.map