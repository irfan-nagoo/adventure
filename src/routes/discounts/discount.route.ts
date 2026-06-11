
import type { FastifyPluginAsync, FastifyRequest } from "fastify";
import { DiscountService } from "../../services/discount.service.impl.js";
import { DiscountRepository } from "../../repository/discount.repository.impl.js";
import { Discounts } from "../../interface/discount.js";
import type { IItemDiscountRequest} from "../../request/Item.discount.request.js";
import type IDiscount from "../../interface/discount.js";
import type { IDiscountRequest } from "../../request/discount.request.js";

const discountRoute: FastifyPluginAsync = async (fastify, opts) => {

    const discountService = new DiscountService(new DiscountRepository(Discounts));
    fastify.post<{Body: IDiscount}>("/", 
        {
        schema: {
      
            body: {
            type: 'object',
            properties: {
                title: { type: 'string' },
                type: { 
                    type: 'string',
                    enum: ['Sale', 'Promotional', 'Festive'] 
                },
                percentage: { type: 'number'},
                totalCount: { type: 'number'},
                expiryDate: {
                     type: 'string',
                    format: 'date-time',
                },
                item:  { type: 'string' }
                }
            }
        }
    },
    async (req, reply) => {
         return discountService.createDiscount(req.body);
    });

    fastify.get("/:id", async (req: FastifyRequest<{ Params: {id: string}}>, res) => {
        const {id} = req.params;
        return discountService.getDiscountById(id);
    });

    fastify.put("/:id/activate", async (req: FastifyRequest<{ Params: {id: string}}>, res) => {
        const {id} = req.params;
        return discountService.activateDiscount(id);
    });

    fastify.put<{Body: IDiscountRequest}>("/applyByCode", 
        {
        schema: {
      
            body: {
            type: 'object',
            properties: {
                code: { type: 'string' },
                amount: { type: 'number'},
                }
            }
        }
    },    
    async (req, reply) => {
         return discountService.applyDiscountByCode(req.body);
    });

    fastify.put<{Body: IItemDiscountRequest}>("/applyByItem", 
        {
        schema: {
      
            body: {
            type: 'object',
            properties: {
                itemId: { type: 'string' },
                price: { type: 'number'},
                }
            }
        }
    },    
    async (req, reply) => {
         return discountService.applyDiscountsByItem(req.body);
    });

    
};

export default discountRoute;