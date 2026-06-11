import {Schema, Types, model} from "mongoose";
import { DiscountType } from "../types/discount.type.js";
import { DiscountStatus } from "../types/discount.status.js";

export default interface IDiscount {
    _id: Types.ObjectId,
    title: string,
    type: DiscountType,
    status: DiscountStatus,
    code: string,
    percentage: number,
    totalCount: number,
    reserveCount: number,
    expiryDate: Date,
    itemId?: string
} 

const discountsSchema = new Schema<IDiscount>({
    title: {type: String},
    type: {
        type: String,
        enum: Object.values(DiscountType),
        default: DiscountType.PROMOTIONAL,
    },
    status: {
        type: String,
        enum: Object.values(DiscountStatus),
        default: DiscountStatus.NEW,
    },
    code: {type: String},
    percentage: {type: Number},
    totalCount: {type: Number},
    reserveCount: {type: Number},
    expiryDate: {
        type: Date,
        default: Date.now
    },
    itemId: {type: String}

}, { timestamps: true });


export const Discounts = model<IDiscount>('Discount', discountsSchema); 