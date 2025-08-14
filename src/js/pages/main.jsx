import React, { useEffect } from 'react'
import Sort from '../components/Sort';
// import Categories from '../components/Categories';

import Catalog from '../components/Catalog';
import Categories from '../components/Categories';

export default function Main() {

  useEffect(()=>{
    window.scrollTo(0,0)
  },[])
  return (
    <>
              <div className="container">
            <div className="content__top">
              <Categories />
              <Sort />
            </div>
            <Catalog></Catalog>
          </div>
          </>
  )
}
