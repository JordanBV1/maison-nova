const asset = (name: string) => `${import.meta.env.BASE_URL}products/${name}`

export type Product = {
  id: string
  name: string
  category: string
  price: number
  image: string
  colorway: string
  badge?: string
}

export const products: Product[] = [
  {
    id: 'hoodie-after-hours',
    name: 'Sudadera Capri',
    category: 'Punto',
    price: 690,
    image: asset('hoodie.jpg'),
    colorway: 'Cachemira marfil',
    badge: 'Nueva',
  },
  {
    id: 'tee-boxy',
    name: 'Camiseta Portofino',
    category: 'Camisería',
    price: 180,
    image: asset('tee.jpg'),
    colorway: 'Algodón pima negro',
  },
  {
    id: 'cap-night',
    name: 'Visera Riviera',
    category: 'Accesorios',
    price: 160,
    image: asset('cap.jpg'),
    colorway: 'Lana virgen negra',
  },
  {
    id: 'runner-04',
    name: 'Zapatilla Milano',
    category: 'Calzado',
    price: 490,
    image: asset('sneaker.jpg'),
    colorway: 'Piel hueso y oro',
    badge: 'Últimas piezas',
  },
  {
    id: 'tote-carry-all',
    name: 'Tote Firenze',
    category: 'Marroquinería',
    price: 950,
    image: asset('tote.jpg'),
    colorway: 'Piel curtida vegetal',
  },
  {
    id: 'crewneck-core',
    name: 'Jersey Tosca',
    category: 'Punto',
    price: 450,
    image: asset('crewneck.jpg'),
    colorway: 'Cachemira greige',
    badge: 'Edición numerada',
  },
]
