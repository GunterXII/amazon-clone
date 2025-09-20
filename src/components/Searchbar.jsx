import React from 'react'
import drop from "../assets/dropdown_icon.png"
import search from "../assets/search_icon.png"
const Searchbar = () => {
  return (
    <div className='nav-search'>
      <div className="nav-search-category">
        <p>Tutti</p>
        <img src={drop} alt="drop" height={12}/>
      </div>
      <input type="text" className='nav-search-input' placeholder='cerca su Amazon'/>
      <img src={search} alt="" className='nav-search-icon'/>
    </div>
  )
}

export default Searchbar
