import { useReducer, createContext, useMemo } from "react"
import type { Dispatch, ReactNode } from "react"
import { budgetReducer, inicialState, type budgetActions, type BudgetState } from "../reducers/budget.reducer"

type BudgetContextProps = {
    state: BudgetState
    dispatch: Dispatch<budgetActions>
    totalExpenses: number
    remainingBudget: number
}

type BudgetProvidersProps = {
    children: ReactNode
}


export const BudgetContext = createContext<BudgetContextProps>(null!)

export const BudgetProvider = ({children} : BudgetProvidersProps) => {

    const [state, dispatch] = useReducer(budgetReducer, inicialState) 
    const totalExpenses = useMemo(() => state.expenses.reduce((total, expense) => expense.amount + total, 0) , [state.expenses])
    const remainingBudget = state.budget - totalExpenses

    return(
        <BudgetContext.Provider
            value={{
                state,
                dispatch,
                totalExpenses,
                remainingBudget
            }}
        >
            {children}
        </BudgetContext.Provider>
    )
}