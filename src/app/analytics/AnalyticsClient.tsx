'use client'

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts'
import { Activity, Users, Laptop } from 'lucide-react'

type BucketData = {
    name: string
    value: number
    color: string
}

type AnalyticsData = {
    employees: BucketData[]
    all: BucketData[]
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-4 border border-primary-200 shadow-xl rounded-xl">
                <p className="font-bold text-primary-900 mb-1">{label || payload[0].name}</p>
                <p className="font-medium text-primary-600">
                    Total: <span className="font-bold text-lg">{payload[0].value}</span> devices
                </p>
            </div>
        )
    }
    return null
}

export default function AnalyticsClient({ data }: { data: AnalyticsData }) {
    const renderCharts = (title: string, icon: any, chartData: BucketData[]) => {
        const Icon = icon

        return (
            <div className="bg-white p-6 rounded-3xl border border-primary-100 shadow-sm space-y-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-primary-50 rounded-2xl text-primary-600">
                        <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-primary-900">{title}</h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Line Chart */}
                    <div className="space-y-4">
                        <h3 className="text-center font-bold text-primary-700 text-sm tracking-wide uppercase">
                            Connection Trend
                        </h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart
                                    data={chartData}
                                    margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12 }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#64748b', fontSize: 12 }}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Line
                                        type="monotone"
                                        dataKey="value"
                                        stroke="#4f46e5"
                                        strokeWidth={4}
                                        dot={{ r: 6, fill: '#4f46e5', strokeWidth: 2, stroke: 'white' }}
                                        activeDot={{ r: 8, strokeWidth: 0 }}
                                        animationDuration={1500}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Pie Chart */}
                    <div className="space-y-4">
                        <h3 className="text-center font-bold text-primary-700 text-sm tracking-wide uppercase">
                            Proportional Distribution
                        </h3>
                        <div className="h-[300px] w-full flex items-center justify-center">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={80}
                                        outerRadius={110}
                                        paddingAngle={5}
                                        dataKey="value"
                                        animationDuration={1500}
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip />} />
                                    <Legend
                                        verticalAlign="bottom"
                                        height={36}
                                        iconType="circle"
                                        formatter={(value, entry: any) => (
                                            <span className="text-sm font-medium text-primary-600 ml-1">{value}</span>
                                        )}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-700 pb-12">
            <div>
                <div className="flex items-center gap-2 text-primary-600 mb-1">
                    <Activity className="h-5 w-5" />
                    <span className="text-sm font-semibold uppercase tracking-wider">Connection Metrics</span>
                </div>
                <h1 className="text-4xl font-black tracking-tight text-primary-900">Analytics Dashboard</h1>
                <p className="mt-2 text-primary-500 max-w-2xl">
                    Distribution of Ninja devices last connection grouped by time ranges.
                </p>
            </div>

            {renderCharts("Devices Assigned to Employees", Users, data.employees)}
            {renderCharts("All Ninja Devices", Laptop, data.all)}
        </div>
    )
}
