import { NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET(request: NextRequest) {
  try {
    // Get basic analytics data
    const [
      totalCampaigns,
      activeCampaigns,
      totalParticipants,
      activeParticipants,
      totalMobileUnits,
      activeMobileUnits,
      totalFranchises,
      activeFranchises,
      totalPartnerships,
      activePartnerships,
      totalEvents,
      upcomingEvents
    ] = await Promise.all([
      db.campaign.count(),
      db.campaign.count({ where: { status: "ACTIVE" } }),
      db.programParticipant.count(),
      db.programParticipant.count({ where: { status: "ACTIVE" } }),
      db.mobileUnit.count(),
      db.mobileUnit.count({ where: { status: "ACTIVE" } }),
      db.franchise.count(),
      db.franchise.count({ where: { status: "ACTIVE" } }),
      db.partnership.count(),
      db.partnership.count({ where: { status: "ACTIVE" } }),
      db.communityEvent.count(),
      db.communityEvent.count({ where: { status: "SCHEDULED" } })
    ])

    // Get financial summary
    const financialRecords = await db.financialRecord.findMany()
    const totalIncome = financialRecords
      .filter(record => record.type === "INCOME")
      .reduce((sum, record) => sum + record.amount, 0)
    const totalExpenses = financialRecords
      .filter(record => record.type === "EXPENSE")
      .reduce((sum, record) => sum + record.amount, 0)
    const netProfit = totalIncome - totalExpenses
    const profitMargin = totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0

    const analytics = {
      overview: {
        totalCampaigns,
        activeCampaigns,
        totalParticipants,
        activeParticipants,
        totalMobileUnits,
        activeMobileUnits,
        totalFranchises,
        activeFranchises,
        totalPartnerships,
        activePartnerships,
        totalEvents,
        upcomingEvents
      },
      financial: {
        totalIncome,
        totalExpenses,
        netProfit,
        profitMargin: Math.round(profitMargin * 100) / 100
      }
    }

    return NextResponse.json(analytics)
  } catch (error) {
    console.error("Error fetching analytics:", error)
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    )
  }
}