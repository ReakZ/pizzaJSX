import React, { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSortType, setOrderType } from '../../redux/slices/sort';

export default function Sort() {
  const [openFilter, setFilter] = useState(false);
  const [activeSort, setActiveSort] = useState(0);

  const listSort = [
    'популярности',
    'цене(по возрст.)',
    'цене(по убыв.)',
    'алфавиту (порядок)',
    'алфавиту (обратно)',
  ];
  const listSorted = ['rating', 'price', 'id'];
  const SortRef = useRef();

  const o = [
    { name: 'популярности', sort: 'rating', order: '' },
    { name: 'цене(по возрст.)', sort: 'price', order: 'asc' },
    { name: 'цене(по убыв.)', sort: 'price', order: 'desc' },
    { name: 'алфавиту (порядок)', sort: 'id', order: 'asc' },
    { name: 'алфавиту (обратно)', sort: 'id', order: 'desc' },
  ];

  const dispatch = useDispatch();
  function changeSort(i) {
    setActiveSort(i);
    setFilter(false);
    dispatch(setSortType(o[i].sort));
    dispatch(setOrderType(o[i].order));
  }

  useEffect(() => {
    const eventClick = (event) => {
      if (!event.composedPath().includes(SortRef.current)) {
        setFilter(false);
      }
    };

    document.body.addEventListener('click', eventClick);

    return () => {
      document.body.removeEventListener('click', eventClick);
    };
  }, []);

  return (
    <div className="sort" ref={SortRef}>
      <div className="sort__label">
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 5C10 5.16927 9.93815 5.31576 9.81445 5.43945C9.69075 5.56315 9.54427 5.625 9.375 5.625H0.625C0.455729 5.625 0.309245 5.56315 0.185547 5.43945C0.061849 5.31576 0 5.16927 0 5C0 4.83073 0.061849 4.68424 0.185547 4.56055L4.56055 0.185547C4.68424 0.061849 4.83073 0 5 0C5.16927 0 5.31576 0.061849 5.43945 0.185547L9.81445 4.56055C9.93815 4.68424 10 4.83073 10 5Z"
            fill="#2C2C2C"
          />
        </svg>
        <b>Сортировка по:</b>
        <span onClick={() => setFilter(!openFilter)}>{o[activeSort].name}</span>
      </div>
      {openFilter && (
        <div className="sort__popup">
          <ul>
            {o.map((type, i) => (
              <li
                className={activeSort === i ? 'active' : ''}
                onClick={() => changeSort(i)}
                key={i}
              >
                {type.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
