import Header from '../Header'
import CartListView from '../CartListView'
import EmptyCartView from '../EmptyCartView'
import CartSummary from '../CartSummary'

import CartContext from '../../context/CartContext'

import './index.css'

const Cart = props => {
  const {codSelected, orderPlaced, onSelectCod, onConfirmOrder} = props

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList, removeAllCartItems} = value
        const showEmptyView = cartList.length === 0

        const onClickRemoveAll = () => {
          removeAllCartItems()
        }

        return (
          <>
            <Header />
            <div className="cart-container">
              {showEmptyView ? (
                <EmptyCartView />
              ) : (
                <div className="cart-content-container">
                  <div className="heading-remove-all-container">
                    <h1 className="cart-heading">My Cart</h1>
                    <button
                      className="remove-all-btn"
                      type="button"
                      onClick={onClickRemoveAll}
                    >
                      Remove All
                    </button>
                  </div>
                  <CartListView />
                  <CartSummary
                    codSelected={codSelected}
                    orderPlaced={orderPlaced}
                    onSelectCod={onSelectCod}
                    onConfirmOrder={onConfirmOrder}
                  />
                </div>
              )}
            </div>
          </>
        )
      }}
    </CartContext.Consumer>
  )
}

export default Cart
