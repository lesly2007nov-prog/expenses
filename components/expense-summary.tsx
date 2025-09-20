"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp, Calendar, PieChart } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseSummaryProps {
  expenses: Expense[]
}

export function ExpenseSummary({ expenses }: ExpenseSummaryProps) {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  const today = new Date().toISOString().split("T")[0]
  const todayExpenses = expenses
    .filter((expense) => expense.date === today)
    .reduce((sum, expense) => sum + expense.amount, 0)

  const thisMonth = new Date().toISOString().slice(0, 7) // YYYY-MM format
  const monthlyExpenses = expenses
    .filter((expense) => expense.date.startsWith(thisMonth))
    .reduce((sum, expense) => sum + expense.amount, 0)

  // Get top category
  const categoryTotals = expenses.reduce(
    (acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount
      return acc
    },
    {} as Record<string, number>,
  )

  const topCategory = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)[0]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Expenses</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">${totalExpenses.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">{expenses.length} transactions</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Today's Spending</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">${todayExpenses.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">
            {expenses.filter((e) => e.date === today).length} transactions today
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">This Month</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">${monthlyExpenses.toFixed(2)}</div>
          <p className="text-xs text-muted-foreground">
            {expenses.filter((e) => e.date.startsWith(thisMonth)).length} transactions
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Top Category</CardTitle>
          <PieChart className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">
            {topCategory ? `$${topCategory[1].toFixed(2)}` : "$0.00"}
          </div>
          <p className="text-xs text-muted-foreground">{topCategory ? topCategory[0] : "No expenses yet"}</p>
        </CardContent>
      </Card>
    </div>
  )
}
