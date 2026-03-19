'use server'

import prisma from '@/lib/prisma'

export async function getConnectionAnalytics() {
    try {
        const allDevices = await prisma.ninjaDevice.findMany({
            select: { last_contact: true }
        })

        const employeeDevices = await prisma.ninjaDevice.findMany({
            where: { bamboo_employee_id: { not: null } },
            select: { last_contact: true }
        })

        const now = new Date()

        const processBuckets = (devices: { last_contact: Date | null }[]) => {
            const buckets = {
                '< 7 days': 0,
                '7-15 days': 0,
                '15-30 days': 0,
                '1-3 months': 0,
                '> 3 months': 0,
                'No data': 0
            }

            devices.forEach(d => {
                if (!d.last_contact) {
                    buckets['No data']++
                    return
                }
                const diffTime = Math.abs(now.getTime() - d.last_contact.getTime())
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

                if (diffDays < 7) buckets['< 7 days']++
                else if (diffDays <= 15) buckets['7-15 days']++
                else if (diffDays <= 30) buckets['15-30 days']++
                else if (diffDays <= 90) buckets['1-3 months']++
                else buckets['> 3 months']++
            })

            return [
                { name: '< 7 days', value: buckets['< 7 days'], color: '#10b981' }, // emerald-500
                { name: '7 to 15 days', value: buckets['7-15 days'], color: '#3b82f6' }, // blue-500
                { name: '15 to 30 days', value: buckets['15-30 days'], color: '#f59e0b' }, // amber-500
                { name: '1 to 3 months', value: buckets['1-3 months'], color: '#f43f5e' }, // rose-500
                { name: '> 3 months', value: buckets['> 3 months'], color: '#64748b' }, // slate-500
                { name: 'No data', value: buckets['No data'], color: '#cbd5e1' } // slate-300
            ]
        }

        return {
            data: {
                employees: processBuckets(employeeDevices),
                all: processBuckets(allDevices)
            }
        }
    } catch (error) {
        console.error('Error fetching analytics:', error)
        return { error: 'Failed to fetch analytics data' }
    }
}
