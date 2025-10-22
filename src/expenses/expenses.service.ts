import { Injectable } from '@nestjs/common';

import { Expense } from './interfaces/expenses.interfaces';

@Injectable()
export class ExpensesService {
    private expenses: Expense[] = [];
    private idCounter = 1;

    constructor () {}

    public async find(): Promise<Expense[]> {
        return this.expenses;
    }
}
