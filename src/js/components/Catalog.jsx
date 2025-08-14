import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import PizzaBlock from './PizzaBlock';
import Loader from './Loader';
import ErrorInfo from '../components/ErrorInfo';
import { Pagination } from './Pagination/Pagination';

import { fetchPizza } from '../../redux/slices/pizza';
import QueryString from 'qs';
import { Link, useNavigate } from 'react-router-dom';
import { setAllFilters } from '../../redux/slices/sort';
// import data from '../../data/data.json';

export default function Catalog() {
  const dispatch = useDispatch();
  const isSearch = useRef(false);
  const isMounted = useRef(false);
  const { items, status,totalCount } = useSelector((state) => state.pizza);
  const { filterType, sortType, orderType, search } = useSelector(
    ({ sort }) => sort
  );
  const { page } = useSelector(({ page }) => page);

  // useEffect(() => {
  //   dispatch(fetchPizza({ page, search, filterType, orderType, sortType }));
  // }, [filterType, sortType, orderType, page]);

  function pizzasMap(items = []) {
    return items
      .filter((pizza) =>
        pizza.title.toLocaleLowerCase().includes(search.toLocaleLowerCase())
      )
      .map((pizza, i) => {
        return (

            <PizzaBlock {...pizza} key={i}/>

        );
      });
  }
  const navigate = useNavigate();

  useEffect(() => {
    if (window.location.search) {
      const params = QueryString.parse(window.location.search.substring(1));

      dispatch(setAllFilters(params));

      isSearch.current = true;
    }
  }, []);

  useEffect(() => {
    if (!isSearch.current) {
      dispatch(fetchPizza({ page, search, filterType, orderType, sortType }));
    }
    isSearch.current = false;
  }, [filterType, sortType, orderType, page]);

  // если изменили первый рендер то
  useEffect(() => {
    if (isMounted.current) {
      const ques = QueryString.stringify({
        page,
        sort: sortType,
        order: orderType,
        category: filterType,
      });
      navigate(`?${ques}`);
    }

    isMounted.current = true;
  }, [filterType, sortType, orderType, page]);
  return (
    <>
      <h2 className="content__title">Все пиццы</h2>
      <div className="content__items">
        {status === 'error' ? (
          <ErrorInfo title={'Пиццы не найдены 😕'} text={'Не дошли'} />
        ) : status === 'loading' ? (
          [...new Array(6)].map((item, index) => <Loader key={index} />)
        ) : (
          pizzasMap(items)
        )}
      </div>
{totalCount >1 && <Pagination totalPage={2}></Pagination>}

    </>
  );
}
