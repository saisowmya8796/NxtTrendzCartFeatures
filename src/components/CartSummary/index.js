// Write your code here
import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const totalAmount = cartList.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      )

      const totalItems = cartList.length

      return (
        <div className="count-summary-container">
          <h1 className="order-total-text">
            Order Total: <span className="amount">Rs {totalAmount}/-</span>
          </h1>
          {totalItems === 1 ? (
            <p className="total-items-in-cart">{totalItems} item in cart</p>
          ) : (
            <p className="total-items-in-cart">{totalItems} items in cart</p>
          )}
          <button className="checkout-btn" type="button">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
