import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const reports = await db.salesReport.findMany({
      include: {
        activities: true,
        performance: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Parse uploadedFiles JSON for each activity
    const processedReports = reports.map(report => ({
      ...report,
      activities: report.activities.map(activity => ({
        ...activity,
        uploadedFiles: activity.uploadedFiles ? JSON.parse(activity.uploadedFiles) : []
      }))
    }))

    return NextResponse.json(processedReports)
  } catch (error) {
    console.error('Error fetching sales reports:', error)
    return NextResponse.json(
      { error: 'Failed to fetch sales reports' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      smName,
      designation,
      month,
      date,
      reportingManager,
      remarks,
      activities,
      performance,
    } = body

    // Create the sales report
    const salesReport = await db.salesReport.create({
      data: {
        smName,
        designation,
        month,
        date,
        reportingManager,
        remarks,
        activities: {
          create: activities.map((activity: any) => ({
            time: activity.time,
            prospectCustomer: activity.prospectCustomer,
            contactNumber: activity.contactNumber,
            callType: activity.callType,
            location: activity.location,
            workedWith: activity.workedWith,
            projectPresented: activity.projectPresented,
            status: activity.status,
            isOffline: activity.isOffline || false,
            isFixedTimeSlot: activity.isFixedTimeSlot || false,
            offlineStartTime: activity.offlineStartTime,
            offlineEndTime: activity.offlineEndTime,
            uploadedFiles: activity.uploadedFiles ? JSON.stringify(activity.uploadedFiles) : null,
          })),
        },
        performance: {
          create: performance.map((metric: any) => ({
            objective: metric.objective,
            ftdBm: metric.ftdBm,
            ftdActual: metric.ftdActual,
            mtdBm: metric.mtdBm,
            mtdActual: metric.mtdActual,
            ftdCustomers: metric.ftdCustomers,
            mtdCustomers: metric.mtdCustomers,
          })),
        },
      },
      include: {
        activities: true,
        performance: true,
      },
    })

    return NextResponse.json(salesReport, { status: 201 })
  } catch (error) {
    console.error('Error creating sales report:', error)
    return NextResponse.json(
      { error: 'Failed to create sales report' },
      { status: 500 }
    )
  }
}