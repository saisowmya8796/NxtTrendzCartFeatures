import {Component} from 'react'
import {withRouter} from 'react-router-dom'

import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import CartContext from '../../context/CartContext'

import './index.css'

class CartSummary extends Component {
  state = {
    codSelected: false,
    orderPlaced: false,
  }

  onSelectCod = () => {
    this.setState({codSelected: true})
  }

  onConfirmOrder = () => {
    this.setState({orderPlaced: true})
  }

  onContinueShopping = (close, removeAllCartItems, history) => {
    close() // Unmount popup
    if (typeof removeAllCartItems === 'function') {
      removeAllCartItems()
    }
    history.replace('/products') // Navigate
  }

  resetState = () => {
    this.setState({codSelected: false, orderPlaced: false})
  }

  render() {
    const {codSelected, orderPlaced} = this.state
    const {history} = this.props

    return (
      <CartContext.Consumer>
        {value => {
          const {cartList, removeAllCartItems} = value
          const totalAmount = cartList.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
          )

          const totalItems = cartList.reduce(
            (sum, item) => sum + item.quantity,
            0,
          )

          return (
            <div className="count-summary-container">
              <h1 className="order-total-text">
                Order Total: <span className="amount">Rs {totalAmount}/-</span>
              </h1>

              <p className="total-items-in-cart">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} in cart
              </p>

              <Popup
                modal
                trigger={
                  <button className="checkout-btn" type="button">
                    Checkout
                  </button>
                }
                onClose={this.resetState}
              >
                {close => (
                  <div className="modal-container">
                    {!orderPlaced ? (
                      <>
                        <h2>Payment</h2>
                        <label>
                          <input type="radio" name="payment-options" disabled />
                          Card
                        </label>
                        <label>
                          <input type="radio" name="payment-options" disabled />
                          Net Banking
                        </label>
                        <label>
                          <input type="radio" name="payment-options" disabled />
                          UPI
                        </label>
                        <label>
                          <input type="radio" name="payment-options" disabled />
                          Wallet
                        </label>

                        <label>
                          <input
                            type="radio"
                            name="payment-options"
                            checked={codSelected}
                            onChange={this.onSelectCod}
                          />
                          Cash on Delivery
                        </label>

                        <p className="bill-text">Items: {totalItems} items</p>
                        <p className="bill-text">Total: ₹{totalAmount}</p>

                        <div className="popup-actions">
                          <button
                            type="button"
                            className="confirm-btn"
                            disabled={!codSelected}
                            onClick={this.onConfirmOrder}
                          >
                            Confirm Order
                          </button>
                          <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => close()}
                          >
                            Cancel
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="success-msg">
                          Your order has been placed successfully
                        </p>
                        <button
                          type="button"
                          className="confirm-btn"
                          onClick={() =>
                            this.onContinueShopping(
                              close,
                              removeAllCartItems,
                              history,
                            )
                          }
                        >
                          Continue Shopping
                        </button>
                      </>
                    )}
                  </div>
                )}
              </Popup>
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default withRouter(CartSummary)
