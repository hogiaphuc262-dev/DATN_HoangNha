import InventoryModels, { IInventory } from '../models/Inventory/InventoryModels';

export const createInventory = async (invData: Partial<IInventory>): Promise<IInventory> => {
  return await InventoryModels.create(invData);
};

export const getInventoryById = async (id: string): Promise<IInventory | null> => {
  return await InventoryModels.findById(id);
};

export const getInventoryByVariantAndBranch = async (variantId: string, branchId: string): Promise<IInventory | null> => {
  return await InventoryModels.findOne({
    product_variant_id: variantId,
    branch_id: branchId
  });
};

export const getInventoryByBranch = async (branchId: string): Promise<IInventory[]> => {
  return await InventoryModels.find({ branch_id: branchId }).populate('product_variant_id').exec();
};

export const getAvailableStock = async (variantId: string, branchId: string): Promise<number> => {
  const inventory = await InventoryModels.findOne({
    product_variant_id: variantId,
    branch_id: branchId
  });
  if (!inventory) return 0;
  return inventory.on_hand - inventory.reserved;
};

export const updateInventory = async (id: string, data: Partial<IInventory>): Promise<IInventory | null> => {
  return await InventoryModels.findByIdAndUpdate(id, data, { new: true });
};

export const reserveInventory = async (variantId: string, branchId: string, quantity: number): Promise<boolean> => {
  const inventory = await InventoryModels.findOne({
    product_variant_id: variantId,
    branch_id: branchId
  });
  if (!inventory) return false;

  const available = inventory.on_hand - inventory.reserved;
  if (available < quantity) return false;

  await InventoryModels.findByIdAndUpdate(inventory._id, {
    reserved: inventory.reserved + quantity
  });
  return true;
};

export const unreserveInventory = async (variantId: string, branchId: string, quantity: number): Promise<boolean> => {
  const inventory = await InventoryModels.findOne({
    product_variant_id: variantId,
    branch_id: branchId
  });
  if (!inventory) return false;

  await InventoryModels.findByIdAndUpdate(inventory._id, {
    reserved: Math.max(0, inventory.reserved - quantity)
  });
  return true;
};

export const consumeInventory = async (variantId: string, branchId: string, quantity: number): Promise<boolean> => {
  const inventory = await InventoryModels.findOne({
    product_variant_id: variantId,
    branch_id: branchId
  });
  if (!inventory) return false;

  const available = inventory.on_hand - inventory.reserved;
  if (available < quantity) return false;

  await InventoryModels.findByIdAndUpdate(inventory._id, {
    on_hand: inventory.on_hand - quantity,
    reserved: Math.max(0, inventory.reserved - quantity)
  });
  return true;
};