'use client'

import { Container, Cart } from '@/app/components/Header/styles'
import { FaShoppingCart } from 'react-icons/fa'

export default function Header() {
  return (
    <div>
      <Container>
        <Cart>
          <FaShoppingCart /> 0
        </Cart>
      </Container>
    </div>
  )
}
