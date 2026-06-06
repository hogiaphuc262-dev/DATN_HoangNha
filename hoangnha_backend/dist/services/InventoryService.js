"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.consumeInventory = exports.unreserveInventory = exports.reserveInventory = exports.updateInventory = exports.getAvailableStock = exports.getInventoryByBranch = exports.getInventoryByVariantAndBranch = exports.getInventoryById = exports.createInventory = void 0;
const InventoryModels_1 = __importDefault(require("../models/Inventory/InventoryModels"));
const createInventory = async (invData) => {
    return await InventoryModels_1.default.create(invData);
};
exports.createInventory = createInventory;
const getInventoryById = async (id) => {
    return await InventoryModels_1.default.findById(id);
};
exports.getInventoryById = getInventoryById;
const getInventoryByVariantAndBranch = async (variantId, branchId) => {
    return await InventoryModels_1.default.findOne({
        product_variant_id: variantId,
        branch_id: branchId
    });
};
exports.getInventoryByVariantAndBranch = getInventoryByVariantAndBranch;
const getInventoryByBranch = async (branchId) => {
    return await InventoryModels_1.default.find({ branch_id: branchId }).populate('product_variant_id').exec();
};
exports.getInventoryByBranch = getInventoryByBranch;
const getAvailableStock = async (variantId, branchId) => {
    const inventory = await InventoryModels_1.default.findOne({
        product_variant_id: variantId,
        branch_id: branchId
    });
    if (!inventory)
        return 0;
    return inventory.on_hand - inventory.reserved;
};
exports.getAvailableStock = getAvailableStock;
const updateInventory = async (id, data) => {
    return await InventoryModels_1.default.findByIdAndUpdate(id, data, { new: true });
};
exports.updateInventory = updateInventory;
const reserveInventory = async (variantId, branchId, quantity) => {
    const inventory = await InventoryModels_1.default.findOne({
        product_variant_id: variantId,
        branch_id: branchId
    });
    if (!inventory)
        return false;
    const available = inventory.on_hand - inventory.reserved;
    if (available < quantity)
        return false;
    await InventoryModels_1.default.findByIdAndUpdate(inventory._id, {
        reserved: inventory.reserved + quantity
    });
    return true;
};
exports.reserveInventory = reserveInventory;
const unreserveInventory = async (variantId, branchId, quantity) => {
    const inventory = await InventoryModels_1.default.findOne({
        product_variant_id: variantId,
        branch_id: branchId
    });
    if (!inventory)
        return false;
    await InventoryModels_1.default.findByIdAndUpdate(inventory._id, {
        reserved: Math.max(0, inventory.reserved - quantity)
    });
    return true;
};
exports.unreserveInventory = unreserveInventory;
const consumeInventory = async (variantId, branchId, quantity) => {
    const inventory = await InventoryModels_1.default.findOne({
        product_variant_id: variantId,
        branch_id: branchId
    });
    if (!inventory)
        return false;
    const available = inventory.on_hand - inventory.reserved;
    if (available < quantity)
        return false;
    await InventoryModels_1.default.findByIdAndUpdate(inventory._id, {
        on_hand: inventory.on_hand - quantity,
        reserved: Math.max(0, inventory.reserved - quantity)
    });
    return true;
};
exports.consumeInventory = consumeInventory;
//# sourceMappingURL=InventoryService.js.map