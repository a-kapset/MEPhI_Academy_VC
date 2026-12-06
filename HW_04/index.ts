type DeliveryMethod = "pickup" | "courier"

interface Order {
  name: string
  price: number
  quantity: number
  delivery: DeliveryMethod
  urgent: boolean
}
