import React from 'react'
import logo from "../assets/amazon_logo.png"
import { Link } from 'react-router-dom'
import country from "../assets/location_icon.png"
import Searchbar from './Searchbar'
import flag from "../assets/us_flag.png"
import drop from "../assets/dropdown_icon.png"
import cart from "../assets/cart_icon.png"
import menu from "../assets/menu_icon.png"

const Navbar = () => {
  return (
    <>
      <nav>
        <Link to="/">
          <img src={logo} alt="logo" width={100} />
        </Link>
        <div className="nav-country">
          <img src={country} alt="location" height={20}/>
          <div>
              <p>Consegna a</p>
              <h1>Regno Unito</h1>
          </div>
        </div>
        <Searchbar />
        <div className="nav-language">
          <img src={flag} alt="bandiera" width={25}/>
          <p>It</p>
          <img src={drop} alt="" width={8}/>
        </div>
        <div className="nav-text">
          <p>Ciao, Accedi</p>
          <h1>Account e Liste <img src={drop} alt="" width={8}/></h1>
        </div>
        <div className="nav-text">
          <p>Resi</p>
          <h1>& Ordini</h1>
        </div>
        <Link className='nav-cart'>
          <img src={cart} alt="carrello" width={35}/>
          <h4>Carrello</h4>
        </Link>
      </nav>
      <div className="nav-bottom">
          <div>
              <img src={menu} alt="menu" width={25}/>
              <p>Tutto</p>
          </div>
          <p>Offerte di oggi</p>
          <p>Servizio Clienti</p>
          <p>Registri</p>
          <p>Carte Regalo</p>
          <p>Vendi</p>
      </div>
    </>
  )
}

export default Navbar