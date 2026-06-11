import type IDiscount from "../interface/discount.js";



export interface IDiscountRepository {

    save(discount: IDiscount) : Promise<IDiscount>;
    
    findById(id: string) : Promise<IDiscount | null>;

    findByCode(code: string): Promise<IDiscount | null>

    findByItemId(itemId: string): Promise<IDiscount | null>

    activate(id: string): Promise<IDiscount | null>;
    
    reserve(id: string): Promise<any>;
}