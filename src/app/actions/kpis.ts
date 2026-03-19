'use server'

import prisma from '@/lib/prisma'

export async function getKPIs() {
    try {
        const result: any[] = await prisma.$queryRaw`
            SELECT
                -- Totales base
                (SELECT COUNT(*) FROM bamboo_employees) AS total_empleados,
                (SELECT COUNT(*) FROM ninja_devices) AS total_equipos,

                -- 1. Empleados con al menos un equipo
                (
                    SELECT COUNT(DISTINCT e.id)
                    FROM bamboo_employees e
                    JOIN ninja_devices n 
                      ON e.id = n.bamboo_employee_id
                ) AS empleados_con_equipo,
                COALESCE((
                    SELECT COUNT(DISTINCT e.id) * 100.0 / NULLIF((SELECT COUNT(*) FROM bamboo_employees), 0)
                    FROM bamboo_employees e
                    JOIN ninja_devices n 
                      ON e.id = n.bamboo_employee_id
                ), 0) AS pct_empleados_con_equipo,

                -- 2. Empleados con más de un equipo
                (
                    SELECT COUNT(*)
                    FROM (
                        SELECT e.id
                        FROM bamboo_employees e
                        JOIN ninja_devices n 
                          ON e.id = n.bamboo_employee_id
                        GROUP BY e.id
                        HAVING COUNT(n.ninja_id) > 1
                    ) t
                ) AS empleados_con_mas_de_un_equipo,
                COALESCE((
                    SELECT COUNT(*) * 100.0 / NULLIF((SELECT COUNT(*) FROM bamboo_employees), 0)
                    FROM (
                        SELECT e.id
                        FROM bamboo_employees e
                        JOIN ninja_devices n 
                          ON e.id = n.bamboo_employee_id
                        GROUP BY e.id
                        HAVING COUNT(n.ninja_id) > 1
                    ) t
                ), 0) AS pct_empleados_con_mas_de_un_equipo,

                -- 3. Empleados sin equipo
                (
                    SELECT COUNT(*)
                    FROM bamboo_employees e
                    LEFT JOIN ninja_devices n 
                      ON e.id = n.bamboo_employee_id
                    WHERE n.ninja_id IS NULL
                ) AS empleados_sin_equipo,
                COALESCE((
                    SELECT COUNT(*) * 100.0 / NULLIF((SELECT COUNT(*) FROM bamboo_employees), 0)
                    FROM bamboo_employees e
                    LEFT JOIN ninja_devices n 
                      ON e.id = n.bamboo_employee_id
                    WHERE n.ninja_id IS NULL
                ), 0) AS pct_empleados_sin_equipo,

                -- 4. Equipos con al menos un usuario
                (
                    SELECT COUNT(*)
                    FROM ninja_devices
                    WHERE bamboo_employee_id IS NOT NULL
                ) AS equipos_con_usuario,
                COALESCE((
                    SELECT COUNT(*) * 100.0 / NULLIF((SELECT COUNT(*) FROM ninja_devices), 0)
                    FROM ninja_devices
                    WHERE bamboo_employee_id IS NOT NULL
                ), 0) AS pct_equipos_con_usuario,

                -- 5. Equipos sin usuario
                (
                    SELECT COUNT(*)
                    FROM ninja_devices
                    WHERE bamboo_employee_id IS NULL
                ) AS equipos_sin_usuario,
                COALESCE((
                    SELECT COUNT(*) * 100.0 / NULLIF((SELECT COUNT(*) FROM ninja_devices), 0)
                    FROM ninja_devices
                    WHERE bamboo_employee_id IS NULL
                ), 0) AS pct_equipos_sin_usuario,

                -- 6. Equipos con sufijo _ext
                (
                    SELECT COUNT(*)
                    FROM ninja_devices
                    WHERE display_name ILIKE '%_ext%'
                ) AS equipos_con_ext,
                COALESCE((
                    SELECT COUNT(*) * 100.0 / NULLIF((SELECT COUNT(*) FROM ninja_devices), 0)
                    FROM ninja_devices
                    WHERE display_name ILIKE '%_ext%'
                ), 0) AS pct_equipos_con_ext,

                -- 7. Equipos con match de serial en provider
                (
                    SELECT COUNT(DISTINCT n.ninja_id)
                    FROM ninja_devices n
                    JOIN provider_devices p
                      ON n.serial_number = p.serial_number
                ) AS equipos_con_match_serial,
                COALESCE((
                    SELECT COUNT(DISTINCT n.ninja_id) * 100.0 / NULLIF((SELECT COUNT(*) FROM ninja_devices), 0)
                    FROM ninja_devices n
                    JOIN provider_devices p
                      ON n.serial_number = p.serial_number
                ), 0) AS pct_equipos_con_match_serial,

                -- 8. Equipos sin _ext y sin provider
                (
                    SELECT COUNT(*)
                    FROM ninja_devices n
                    LEFT JOIN provider_devices p
                      ON n.serial_number = p.serial_number
                    WHERE n.display_name NOT ILIKE '%\\_ext' ESCAPE '\\'
                      AND p.provider_id IS NULL
                ) AS equipos_sin_ext_y_sin_provider,
                COALESCE((
                    SELECT COUNT(*) * 100.0 / NULLIF((SELECT COUNT(*) FROM ninja_devices), 0)
                    FROM ninja_devices n
                    LEFT JOIN provider_devices p
                      ON n.serial_number = p.serial_number
                    WHERE n.display_name NOT ILIKE '%\\_ext' ESCAPE '\\'
                      AND p.provider_id IS NULL
                ), 0) AS pct_equipos_sin_ext_y_sin_provider;
        `

        // Convert any Decimal/BigInt to serializable types
        const kpis = result[0] || {}

        const data = Object.fromEntries(
            Object.entries(kpis).map(([key, value]) => {
                const num = Number(value)
                if (key.startsWith('pct_')) {
                    return [key, Math.round(num * 100) / 100] // round pct
                }
                return [key, num]
            })
        )

        return { data }
    } catch (error) {
        console.error('Error fetching KPIs:', error)
        return { error: 'Failed to fetch KPIs' }
    }
}

export async function getKPIDetails(kpiKey: string) {
    try {
        let data: any[] = []
        let type: 'employees' | 'devices' = 'employees'

        switch (kpiKey) {
            case 'empleados_con_equipo':
                data = await prisma.bambooEmployee.findMany({
                    where: { ninja_devices: { some: {} } },
                    include: { ninja_devices: true },
                    orderBy: { display_name: 'asc' }
                })
                break
            case 'empleados_con_mas_de_un_equipo':
                const empIds = await prisma.$queryRaw<{ id: string }[]>`
                    SELECT e.id
                    FROM bamboo_employees e
                    JOIN ninja_devices n ON e.id = n.bamboo_employee_id
                    GROUP BY e.id
                    HAVING COUNT(n.ninja_id) > 1
                `
                data = await prisma.bambooEmployee.findMany({
                    where: { id: { in: empIds.map(e => e.id) } },
                    include: { ninja_devices: true },
                    orderBy: { display_name: 'asc' }
                })
                break
            case 'empleados_sin_equipo':
                data = await prisma.bambooEmployee.findMany({
                    where: { ninja_devices: { none: {} } },
                    orderBy: { display_name: 'asc' }
                })
                break
            case 'equipos_con_usuario':
                type = 'devices'
                data = await prisma.ninjaDevice.findMany({
                    where: { bamboo_employee_id: { not: null } },
                    include: { employee: true },
                    orderBy: { display_name: 'asc' }
                })
                break
            case 'equipos_sin_usuario':
                type = 'devices'
                data = await prisma.ninjaDevice.findMany({
                    where: { bamboo_employee_id: null },
                    include: { employee: true },
                    orderBy: { display_name: 'asc' }
                })
                break
            case 'equipos_con_ext':
                type = 'devices'
                data = await prisma.ninjaDevice.findMany({
                    where: { display_name: { contains: '_ext', mode: 'insensitive' } },
                    include: { employee: true },
                    orderBy: { display_name: 'asc' }
                })
                break
            case 'equipos_con_match_serial':
                type = 'devices'
                const matchIds = await prisma.$queryRaw<{ ninja_id: bigint }[]>`
                    SELECT DISTINCT n.ninja_id
                    FROM ninja_devices n
                    JOIN provider_devices p ON n.serial_number = p.serial_number
                `
                data = await prisma.ninjaDevice.findMany({
                    where: { ninja_id: { in: matchIds.map(m => m.ninja_id) } },
                    include: { employee: true },
                    orderBy: { display_name: 'asc' }
                })
                break
            case 'equipos_sin_ext_y_sin_provider':
                type = 'devices'
                const validIds = await prisma.$queryRaw<{ ninja_id: bigint }[]>`
                    SELECT n.ninja_id
                    FROM ninja_devices n
                    LEFT JOIN provider_devices p ON n.serial_number = p.serial_number
                    WHERE n.display_name NOT ILIKE '%\\_ext' ESCAPE '\\'
                    AND p.provider_id IS NULL
                `
                data = await prisma.ninjaDevice.findMany({
                    where: { ninja_id: { in: validIds.map(m => m.ninja_id) } },
                    include: { employee: true },
                    orderBy: { display_name: 'asc' }
                })
                break
            default:
                return { error: 'Unknown KPI Key' }
        }

        // Format for Server Actions (convert BigInts)
        if (type === 'employees') {
            data = data.map(emp => ({
                ...emp,
                ninja_serials: emp.ninja_devices?.map((n: any) => n.serial_number).filter(Boolean).join(', ') || '',
                ninja_devices: emp.ninja_devices?.map((n: any) => ({
                    ...n,
                    ninja_id: n.ninja_id.toString(),
                }))
            }))
        } else {
            data = data.map(dev => ({
                ...dev,
                ninja_id: dev.ninja_id.toString(),
            }))
        }

        return { data, type }
    } catch (error) {
        console.error('Error fetching KPI details:', error)
        return { error: 'Failed to fetch KPI details' }
    }
}
