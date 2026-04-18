"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserReviews = exports.deleteReview = exports.updateReview = exports.getReviewById = exports.getProductReviews = exports.createReview = void 0;
const constants_1 = require("../config/constants");
const ReviewService = __importStar(require("../services/ReviewService"));
const createReview = async (req, res) => {
    try {
        const { product_id, rating, title, comment } = req.body;
        const review = await ReviewService.createReview({
            product_id,
            user_id: req.user?.id,
            rating,
            title,
            comment
        });
        res.status(constants_1.HTTP_STATUS.CREATED).json({
            message: 'Tạo đánh giá thành công',
            data: review
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.createReview = createReview;
const getProductReviews = async (req, res) => {
    try {
        const reviews = await ReviewService.getProductReviews(req.params.productId);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy danh sách đánh giá thành công',
            data: reviews
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getProductReviews = getProductReviews;
const getReviewById = async (req, res) => {
    try {
        const review = await ReviewService.getReviewById(req.params.id);
        if (!review) {
            res.status(constants_1.HTTP_STATUS.NOT_FOUND).json({
                message: 'Đánh giá không tồn tại'
            });
            return;
        }
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy đánh giá thành công',
            data: review
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getReviewById = getReviewById;
const updateReview = async (req, res) => {
    try {
        const review = await ReviewService.updateReview(req.params.id, req.body);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Cập nhật đánh giá thành công',
            data: review
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.updateReview = updateReview;
const deleteReview = async (req, res) => {
    try {
        await ReviewService.deleteReview(req.params.id);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Xóa đánh giá thành công'
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.deleteReview = deleteReview;
const getUserReviews = async (req, res) => {
    try {
        const reviews = await ReviewService.getUserReviews(req.user?.id);
        res.status(constants_1.HTTP_STATUS.OK).json({
            message: 'Lấy danh sách đánh giá của bạn thành công',
            data: reviews
        });
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
            message: errorMessage
        });
    }
};
exports.getUserReviews = getUserReviews;
//# sourceMappingURL=ReviewController.js.map