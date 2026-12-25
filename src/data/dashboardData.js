export const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
export const number = new Intl.NumberFormat('en-US')
export const dateLabel = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })
export const dateTime = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
export const dayStart = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())
export const addDays = (date, days) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
export const inputDate = (date) => [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(value => String(value).padStart(2, '0')).join('-')

export const products = [
  { name: 'KeyForge K87', sku: 'KEY-K87-BK', stock: 3, min: 10, price: 89, kind: 'keyboard' },
  { name: 'Volt USB-C Hub', sku: 'ACC-VH7-GR', stock: 5, min: 12, price: 59, kind: 'hub' },
  { name: 'SolidCore 1TB SSD', sku: 'SSD-SC1TB', stock: 0, min: 8, price: 119, kind: 'drive' },
  { name: 'AeroBook Pro 14', sku: 'LAP-AP14-8-256-SV', stock: 12, min: 5, price: 1249 },
  { name: 'VisionEdge 27″ 4K', sku: 'MON-VE27-4K', stock: 18, min: 6, price: 429 },
  { name: 'SonicWave ANC 2', sku: 'AUD-SW02-BK', stock: 24, min: 6, price: 189 },
  { name: 'Glide Pro Wireless', sku: 'MSE-GP40-BK', stock: 31, min: 8, price: 69 },
  { name: 'PixelPrint L240', sku: 'PRN-L240', stock: 15, min: 5, price: 279 },
]

export function stockStatus(product) {
  return product.stock === 0 ? 'Out of stock' : product.stock <= product.min ? 'Low stock' : 'In stock'
}

export function sampleTransactions(now) {
  const names = ['Walk-in customer', 'Olivia Chen', 'Liam Rivera', 'Sophia Patel', 'Noah Kim', 'Emma Wilson', 'Walk-in customer']
  const rows = []
  for (let offset = 0; offset < 760; offset++) {
    const day = addDays(now, -offset)
    const seed = Math.abs(Math.round(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate()) / 86400000))
    const volume = 3 + ((seed * 17 ^ seed * 11) % 12) + (day.getDay() === 6 ? 4 : 0)
    for (let index = 0; index < volume; index++) {
      const key = seed * 13 + index * 7
      const item = products[(key ^ (key >>> 4)) % products.length]
      const date = offset === 0
        ? new Date(day.getTime() + (now.getTime() - day.getTime()) * (index + 1) / volume)
        : new Date(day.getFullYear(), day.getMonth(), day.getDate(), 9 + Math.floor(index / 2), (index * 13) % 60)
      rows.push({
        id: `POS-${(seed - 19000) * 20 + index}`, date, item,
        customer: names[key % names.length], cashier: ['Alex Morgan', 'Jamie Lee'][key % 2],
        method: ['Credit card', 'Cash', 'Debit card', 'Mobile pay'][key % 4],
        total: item.price + (index % 4 === 1 ? 59 : 0),
        status: index === 2 && seed % 3 === 0 ? 'Pending' : index === 4 && seed % 5 === 0 ? 'Refunded' : 'Completed',
      })
    }
  }
  return rows.sort((a, b) => b.date - a.date)
}

export function periodBounds(period, now, custom) {
  const today = dayStart(now)
  const end = addDays(today, 1)
  let start = today
  if (period === 'This Week') start = addDays(today, -((today.getDay() + 6) % 7))
  if (period === 'This Month') start = new Date(today.getFullYear(), today.getMonth(), 1)
  if (period === 'This Year') start = new Date(today.getFullYear(), 0, 1)
  if (period === 'Custom Date Range' && custom.start && custom.end && custom.start <= custom.end) {
    return [new Date(`${custom.start}T00:00:00`), addDays(new Date(`${custom.end}T00:00:00`), 1)]
  }
  return [start, end]
}

export function totals(rows) {
  const done = rows.filter(row => row.status === 'Completed')
  const revenue = done.reduce((sum, row) => sum + row.total, 0)
  return { revenue, sales: done.length, orders: rows.length, average: done.length ? revenue / done.length : 0 }
}

export function chartSeries(rows, start, end, grouping) {
  const buckets = new Map()
  const bucketFor = (date) => {
    if (grouping === 'Monthly') return new Date(date.getFullYear(), date.getMonth(), 1)
    if (grouping === 'Weekly') return addDays(date, -((date.getDay() + 6) % 7))
    return dayStart(date)
  }
  for (let date = bucketFor(start); date < end; date = grouping === 'Monthly'
    ? new Date(date.getFullYear(), date.getMonth() + 1, 1) : addDays(date, grouping === 'Weekly' ? 7 : 1)) {
    const label = grouping === 'Monthly' ? date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }) : dateLabel.format(date)
    buckets.set(+date, { label, revenue: 0, sales: 0 })
  }
  rows.forEach(row => {
    if (row.status !== 'Completed') return
    const bucket = buckets.get(+bucketFor(row.date))
    if (bucket) { bucket.revenue += row.total; bucket.sales++ }
  })
  return [...buckets.values()]
}
