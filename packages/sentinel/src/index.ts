export interface MetricPoint {
	timestamp: number // ms
	value: number
}

export interface ServerMetrics {
	cpu: MetricPoint[]
	ram: MetricPoint[]
	networkIn: MetricPoint[]
	networkOut: MetricPoint[]
}

export interface ServerStaticInfo {
	id: string
	name: string
	vendor: string
	ip: string
	location: string
}

export interface ServerLogs {
	serverId: string
	entries: LogEntry[]
}

export interface LogEntry {
	id: string
	level: 'info' | 'warn' | 'error' | 'debug'
	timestamp: number
	message: string
	source: 'OS' | 'Hardware' | 'App' | 'Network'
}
