import { planSchema } from '../schemas/zodSchemas/plan.schema.js';
import { InvalidPlanError } from '../errors/plan.errors.js';

export default class PlanValidator {
    validarPlan(data) {
        return planSchema.parseAsync(data)
            .catch(() => { throw new InvalidPlanError(); });
    }
}
