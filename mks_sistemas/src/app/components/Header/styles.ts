import styled from 'styled-components'

export const Container = styled.header`
  grid-area: header;

  height: 101px;
  width: 100%;

  background-color: #0f52ba;

  display: flex;
  justify-content: space-between;
`
export const Cart = styled.button`
  border: none;
  background: #ffffff;

  > svg {
    color: #000000;
    font-size: 36px;
  }
`
