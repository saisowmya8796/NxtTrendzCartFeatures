import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  addCartItem = product => {
    this.setState(prevState => {
      const cartList = prevState.cartList || []
      const existingItem = cartList.find(item => item.id === product.id)

      if (existingItem) {
        /* item already exists, just update quantity */
        return {
          cartList: cartList.map(item =>
            item.id === product.id
              ? {...item, quantity: item.quantity + product.quantity}
              : item,
          ),
        }
      }
      /* Item doesn't exist => add that new product in to cartList */
      return {cartList: [...cartList, product]}
    })
  }

  removeCartItem = id => {
    const {cartList} = this.state
    const filteredCartList = cartList.filter(item => item.id !== id)
    this.setState({cartList: filteredCartList})
  }

  incrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(item => {
        if (item.id === id) {
          return {...item, quantity: item.quantity + 1}
        }
        return item
      }),
    }))
  }

  decrementCartItemQuantity = (id, quantity) => {
    if (quantity > 0) {
      this.setState(prevState => ({
        cartList: prevState.cartList.map(item => {
          if (item.id === id) {
            return {...item, quantity: item.quantity - 1}
          }
          return item
        }),
      }))
    }
    /* In React, setState() is asynchronous.
      That means the line after your first setState() runs before the state actually updates.
      The variable quantity still holds the old value — it’s the value before the first setState(). 
      
      Let’s say: quantity = 1
      You call:  decrementCartItemQuantity(id, 1)
      
      1️⃣ First if (quantity > 0) runs → ✅ true → triggers setState() to decrement to 0.
          But React hasn’t updated the state yet.

      2️⃣ Next line: if (quantity - 1 === 0)
            Now quantity is still 1 (the old value),
            so quantity - 1 === 0 → ✅ true → executes again → removes item.

      ✅ That’s why it works — but it’s based on the previous value, not the updated state. */
    if (quantity - 1 === 0) {
      this.setState(prevState => ({
        cartList: prevState.cartList.filter(item => item.id !== id),
      }))
    }
  }

  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
          removeAllCartItems: this.removeAllCartItems,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
