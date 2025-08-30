"use client"

import { useState, useEffect } from "react"
import { merchantAnalyticsSummary } from "@/ai/flows/merchant-analytics-summary"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"
import { Skeleton } from "../ui/skeleton"
import { Lightbulb } from "lucide-react"

export function AnalyticsSummary() {
  const [summary, setSummary] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getSummary = async () => {
      try {
        const result = await merchantAnalyticsSummary({
          merchantId: "pizza-palace-123",
          numReservations: 2350,
          totalRevenue: 45231.89,
          popularDeals: "50% Off Large Pizzas, BOGO Calzones"
        })
        setSummary(result.summary)
      } catch (error) {
        console.error("Failed to get analytics summary:", error)
        setSummary("Could not load AI summary at this time.")
      } finally {
        setLoading(false)
      }
    }
    getSummary()
  }, [])

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-accent"/>
            <CardTitle className="text-lg">AI-driven Insights</CardTitle>
        </div>
        <CardDescription>A quick summary of your performance.</CardDescription>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">{summary}</p>
        )}
      </CardContent>
    </Card>
  )
}
