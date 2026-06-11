import type IDiscount from "../interface/discount.js";
import type { IDiscountRequest } from "../request/discount.request.js";
import type { IItemDiscountRequest } from "../request/Item.discount.request.js";

export interface IDiscountService {

    createDiscount(discount: IDiscount): Promise<IDiscount>;

    getDiscountById(id: string): Promise<IDiscount | null>;

    activateDiscount(id: string): Promise<IDiscount | null>;

    applyDiscountByCode(req: IDiscountRequest): Promise<any>;

    applyDiscountsByItem(req: IItemDiscountRequest) : Promise<any>
}