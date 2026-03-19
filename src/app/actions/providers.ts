'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getProviderDevices(search?: string) {
    try {
        const devices = await prisma.providerDevice.findMany({
            where: search ? {
                OR: [
                    { serial_number: { contains: search, mode: 'insensitive' } },
                    { display_name: { contains: search, mode: 'insensitive' } },
                    { system_name: { contains: search, mode: 'insensitive' } },
                ]
            } : {},
            orderBy: { created: 'desc' }
        })
        return { data: devices }
    } catch (error) {
        console.error('Error fetching provider devices:', error)
        return { error: 'Failed to fetch provider devices' }
    }
}

export async function getProviderDevice(id: number) {
    try {
        const device = await prisma.providerDevice.findUnique({
            where: { provider_id: id }
        })
        return { data: device }
    } catch (error) {
        console.error('Error fetching provider device:', error)
        return { error: 'Failed to fetch provider device' }
    }
}

export async function upsertProviderDevice(data: any) {
    try {
        const { provider_id, ...rest } = data;
        let device;

        if (provider_id) {
            device = await prisma.providerDevice.update({
                where: { provider_id: Number(provider_id) },
                data: {
                    ...rest,
                }
            })
        } else {
            device = await prisma.providerDevice.create({
                data: {
                    ...rest,
                    created: new Date(),
                }
            })
        }

        revalidatePath('/providers')
        return { data: device }
    } catch (error) {
        console.error('Error saving provider device:', error)
        return { error: 'Failed to save provider device' }
    }
}

export async function deleteProviderDevice(id: number) {
    try {
        await prisma.providerDevice.delete({
            where: { provider_id: id }
        })
        revalidatePath('/providers')
        return { success: true }
    } catch (error) {
        console.error('Error deleting provider device:', error)
        return { error: 'Failed to delete provider device' }
    }
}
