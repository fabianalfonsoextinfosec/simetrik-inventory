'use server'

import prisma from '@/lib/prisma'

export async function getEmployees(search?: string) {
    try {
        const rawEmployees = await prisma.bambooEmployee.findMany({
            where: search ? {
                OR: [
                    { display_name: { contains: search, mode: 'insensitive' } },
                    { work_email: { contains: search, mode: 'insensitive' } },
                ]
            } : {},
            orderBy: { display_name: 'asc' },
            include: {
                ninja_devices: true
            }
        })

        const employees = rawEmployees.map(emp => ({
            ...emp,
            ninja_serials: emp.ninja_devices?.map(n => n.serial_number).filter(Boolean).join(', ') || '',
            ninja_devices: emp.ninja_devices?.map(n => ({
                ...n,
                ninja_id: n.ninja_id.toString(), // Convert BigInt to string for Server Action serialization
            }))
        }))

        return { data: employees }
    } catch (error) {
        console.error('Error fetching employees:', error)
        return { error: 'Failed to fetch employees' }
    }
}
