import React, { useState,useEffect } from 'react';
import { useSelector,useDispatch } from 'react-redux';
import { getCategories } from '../../redux/slices/filter';
import { setFilterType } from '../../redux/slices/sort';
import { setPage } from '../../redux/slices/page';

export default function Categories() {

const dispatch= useDispatch()
  const { categories, isLoading } = useSelector(({ categories }) => categories);
  useEffect(() => {
    dispatch(getCategories())
  }, []);


  const [activeCategory, setActiveCategory] = useState(0);



  function onClickActive(i) {
    setActiveCategory(i);
    dispatch(setFilterType(i))
    dispatch(setPage(1))
  }

  return (
    <div className="categories">
      <ul>
        {categories.length?categories.map((category, i) => (
          <li
            className={activeCategory === i ? 'active' : ''}
            key={i}
            onClick={() => onClickActive(i)}
          >
            {category}
          </li>
        )):'Нет категорий'}
      </ul>
    </div>
  );
}
