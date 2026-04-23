export type Product = {
  id: string
  sku: string
  name: string
  price: number
  category: string
  stock: number
  color: string
}

export const CATEGORIES = ['All', 'Beverages', 'Snacks', 'Dairy', 'Grocery', 'Household'] as const

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    sku: 'BV-1001',
    name: 'Bottled water 500ml',
    price: 25,
    category: 'Beverages',
    stock: 240,
    color: '#0ea5e9',
  },
  {
    id: '2',
    sku: 'BV-1002',
    name: 'Cola 330ml',
    price: 45,
    category: 'Beverages',
    stock: 120,
    color: '#dc2626',
  },
  {
    id: '3',
    sku: 'SN-2001',
    name: 'Chips barbeque',
    price: 35,
    category: 'Snacks',
    stock: 80,
    color: '#f59e0b',
  },
  {
    id: '4',
    sku: 'SN-2002',
    name: 'Energy bar',
    price: 55,
    category: 'Snacks',
    stock: 45,
    color: '#84cc16',
  },
  {
    id: '5',
    sku: 'DY-3001',
    name: 'Full cream milk 1L',
    price: 95,
    category: 'Dairy',
    stock: 36,
    color: '#f8fafc',
  },
  {
    id: '6',
    sku: 'DY-3002',
    name: 'Cheddar 200g',
    price: 120,
    category: 'Dairy',
    stock: 18,
    color: '#fbbf24',
  },
  {
    id: '7',
    sku: 'GR-4001',
    name: 'Jasmine rice 2kg',
    price: 180,
    category: 'Grocery',
    stock: 50,
    color: '#a8a29e',
  },
  {
    id: '8',
    sku: 'GR-4002',
    name: 'Canned sardines',
    price: 42,
    category: 'Grocery',
    stock: 200,
    color: '#1e3a5f',
  },
  {
    id: '9',
    sku: 'HH-5001',
    name: 'Dish soap 500ml',
    price: 75,
    category: 'Household',
    stock: 32,
    color: '#22d3ee',
  },
  {
    id: '10',
    sku: 'HH-5002',
    name: 'Paper towels 2pk',
    price: 110,
    category: 'Household',
    stock: 9,
    color: '#e2e8f0',
  },
]
