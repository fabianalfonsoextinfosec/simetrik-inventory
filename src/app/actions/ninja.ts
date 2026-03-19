'use server'

import prisma from '@/lib/prisma'

export async function getNinjaDevices(search?: string) {
    try {
        const devices = await prisma.ninjaDevice.findMany({
            where: search ? {
                OR: [
                    { display_name: { contains: search, mode: 'insensitive' } },
                    { system_name: { contains: search, mode: 'insensitive' } },
                    { serial_number: { contains: search, mode: 'insensitive' } },
                ]
            } : {},
            include: {
                employee: true
            },
            orderBy: { last_contact: 'desc' }
        })
        return { data: devices }
    } catch (error) {
        console.error('Error fetching ninja devices:', error)
        return { error: 'Failed to fetch ninja devices' }
    }
}
