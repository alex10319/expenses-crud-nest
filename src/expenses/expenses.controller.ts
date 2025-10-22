import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';

import { ExpensesService } from './expenses.service';

@Controller('expenses')
export class ExpensesController {
    constructor(private readonly expensesService: ExpensesService) {}

    @Get()
    @HttpCode(HttpStatus.OK)
    public getExpenses() {
        return this.expensesService.find();
    }

    // TODO: createExpense, updateExpense, deleteExpense, findOne (opcional), summary
}
