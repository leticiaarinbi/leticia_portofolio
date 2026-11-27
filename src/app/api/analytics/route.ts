import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    // 1. Total counts
    const totalPageviews = await prisma.analyticsEvent.count({
      where: { type: 'pageview' }
    });

    const totalCvDownloads = await prisma.analyticsEvent.count({
      where: { type: 'cv_download' }
    });

    const totalProjectClicks = await prisma.analyticsEvent.count({
      where: { type: 'project_click' }
    });

    const totalInquiries = await prisma.message.count();

    // 2. Unique visitors count (distinct ipHash)
    const uniqueEvents = await prisma.analyticsEvent.findMany({
      where: { type: 'pageview' },
      select: { ipHash: true },
      distinct: ['ipHash']
    });
    const uniqueVisitors = Math.max(uniqueEvents.length, 1);

    // 3. Conversion rate: (CV downloads + Inquiries) / Unique Visitors * 100
    const conversionRate = Number(
      (((totalCvDownloads + totalInquiries) / Math.max(1, uniqueVisitors)) * 100).toFixed(1)
    );

    // 4. Daily trend (past 7 days)
    const now = new Date();
    const days: { date: string; label: string; pageviews: number; cvDownloads: number }[] = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().slice(0, 10);
      const dayLabel = d.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' });

      const start = new Date(d);
      start.setHours(0, 0, 0, 0);
      const end = new Date(d);
      end.setHours(23, 59, 59, 999);

      const [pvCount, cvCount] = await Promise.all([
        prisma.analyticsEvent.count({
          where: {
            type: 'pageview',
            createdAt: { gte: start, lte: end }
          }
        }),
        prisma.analyticsEvent.count({
          where: {
            type: 'cv_download',
            createdAt: { gte: start, lte: end }
          }
        })
      ]);

      days.push({
        date: dateStr,
        label: dayLabel,
        pageviews: pvCount,
        cvDownloads: cvCount
      });
    }

    // 5. Top clicked projects
    const projectClickEvents = await prisma.analyticsEvent.findMany({
      where: { type: 'project_click', target: { not: null } },
      select: { target: true }
    });

    const projectCounts: Record<string, number> = {};
    projectClickEvents.forEach((e) => {
      if (e.target) {
        projectCounts[e.target] = (projectCounts[e.target] || 0) + 1;
      }
    });

    const topProjects = Object.entries(projectCounts)
      .map(([target, clicks]) => ({ target, clicks }))
      .sort((a, b) => b.clicks - a.clicks)
      .slice(0, 5);

    // 6. Recent activity log (latest 10 events)
    const recentEvents = await prisma.analyticsEvent.findMany({
      take: 8,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        type: true,
        path: true,
        target: true,
        referrer: true,
        createdAt: true
      }
    });

    return NextResponse.json({
      metrics: {
        totalPageviews: Math.max(totalPageviews, 1),
        uniqueVisitors,
        totalCvDownloads,
        totalProjectClicks,
        totalInquiries,
        conversionRate
      },
      dailyTrend: days,
      topProjects,
      recentEvents
    });
  } catch (error) {
    console.error('Error fetching analytics stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    );
  }
}
