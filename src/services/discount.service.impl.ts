import type { IDiscountRequest } from "../request/discount.request.js";
import type { IDiscountRepository } from "../repository/discount.repository.js";
import type { IDiscountService } from "./discount.service.js";
import type { IItemDiscountRequest } from "../request/Item.discount.request.js";
import type IDiscount from "../interface/discount.js";
import { DiscountStatus } from "../types/discount.status.js";

export class DiscountService implements IDiscountService {
    
    private static readonly DEFAULT_DISCOUNT_THRESHHOLD: number = 500;

    constructor(private repository: IDiscountRepository){}

    async createDiscount(discount : IDiscount): Promise<IDiscount> { 
        this.createNew(discount);
        discount = await this.repository.save(discount);  
        return discount;
    }
    
    async getDiscountById(id: string): Promise<IDiscount | null> {
        var discount = await this.repository.findById(id);
        if (discount) {
            return discount;
        } else {
            throw new Error("Discount not found");
        } 
    }

    async activateDiscount(id: string): Promise<IDiscount | null> {
        var discount = await this.repository.findById(id);
        if (discount) {

            if(this.isReadyForActivation(discount)) {
                discount = await this.repository.activate(id);
                if (discount) {
                    return discount;
                } else {
                    throw new Error("Activation was not suffessfull")
                }

            } else {
                throw new Error("Discount already expired");
            }

        } else {
            throw Error("Discount not found");
        } 
    }
    
    async applyDiscountByCode(req: IDiscountRequest): Promise<any> {
        var discount = await this.repository.findByCode(req.code);
        if (discount) {

            const discountedAmt = this.applyByCode(discount, req.amount)
            await this.repository.reserve(discount._id?.toString())
            return {
                originalAmount: req.amount,
                discountPercentage: discount.percentage,
                finalAmount: discountedAmt
            }

        } else {
            throw Error("Discount code not found");
        }
    }

    async applyDiscountsByItem(req: IItemDiscountRequest) : Promise<any> {
         var discount = await this.repository.findByItemId(req.itemId);
        if (discount) {
            
            const discountedAmt = this.applyByItem(discount, req.price)
            return {
                originalPrice: req.price,
                discountPercentage: discount.percentage,
                finalPrice: discountedAmt
            }

        } else {
            throw Error("Discount item not found");
        }
    }
    

    private createNew(discount : IDiscount): void {
        discount.status = DiscountStatus.NEW;
        discount.reserveCount = 0;
        discount.code = this.generateUniqueCode()
    }

    private isReadyForActivation(discount : IDiscount): boolean {
        if(discount.expiryDate >= new Date()) {
            return true;
        }
        return false
    }

    private applyByCode(discount : IDiscount, cartAmount: number): number {
        if(discount.expiryDate >= new Date() 
            && discount.status == DiscountStatus.ACTIVE
            && discount.totalCount - discount.reserveCount > 0
            && !discount.itemId
            && cartAmount > DiscountService.DEFAULT_DISCOUNT_THRESHHOLD) {

            const discountedAmt = cartAmount * (discount.percentage/100);
            return +(cartAmount - discountedAmt).toFixed(2);
        }
        throw new Error("Discount is not applicable")
    }

    private applyByItem(discount : IDiscount, price: number): number {
        if(discount.expiryDate >= new Date() 
            && discount.status == DiscountStatus.ACTIVE) {

            const discountedAmt = price * (discount.percentage/100);
            return +(price - discountedAmt).toFixed(2);
        }
        throw new Error("Discount is not applicable")
    }

    private generateUniqueCode(): string {
        return Math.random().toString(36).slice(2)
    }

}