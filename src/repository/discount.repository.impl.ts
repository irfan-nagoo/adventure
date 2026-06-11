import type { Model } from "mongoose";
import type { IDiscountRepository } from "./discount.repository.js";
import type IDiscount from "../interface/discount.js";
import { DiscountStatus } from "../types/discount.status.js";



export class DiscountRepository implements IDiscountRepository {

    constructor(private model: Model<IDiscount>){}

    async save(discount: IDiscount) : Promise<IDiscount> {
        return await this.model.create(discount);
    }
    
    async findById(id: string) : Promise<IDiscount | null> {
        return await this.model.findById(id)
    }

    async findByCode(code: string): Promise<IDiscount | null> {
        return await this.model.findOne({code: code})
    }

    async findByItemId(itemId: string): Promise<IDiscount | null> {
        return await this.model.findOne({itemId: itemId})
    }
    
    async activate(id: string): Promise<IDiscount | null> {
        return await this.model.findByIdAndUpdate(id, { $set: { status: DiscountStatus.ACTIVE}}, { new: true })
    }

    async reserve(id: string): Promise<any> {
        return await this.model.findByIdAndUpdate(id, { $inc: { reserveCount:  1 }});
    }
}