import React, { useEffect, useState } from 'react';

import styles from './index.module.scss';
import { useSelector, useDispatch } from 'react-redux';
import { setPage } from '../../../redux/slices/page';

export const Pagination = ({ currentPage, setCurrentPage, totalPage = 1 }) => {
  const [total, setTotal] = useState(1);
  const { page } = useSelector((state) => state.page);

  const { totalCount } = useSelector((state) => state.pizza);

  useEffect(() => {
    if (totalCount) {
      setTotal(totalCount);
    } else {
      setTotal(1);
    }
  }, [totalCount]);

  const dispatch = useDispatch();
  return (


        <ul className={styles.root}>
          <li
            className="page"
            onClick={() => dispatch(setPage(page === 0 ? page - 1 : 1))}
          >
            {'<'}
          </li>

          {[...new Array(total)].map((_, i) => (
            <li
              onClick={() => dispatch(setPage(i + 1))}
              key={i}
              className={page === i + 1 ? 'page active' : 'page'}
            >
              {i + 1}
            </li>
          ))}
          <li
            className="page"
            onClick={() => dispatch(setPage(page < total ? page + 1 : total))}
          >
            {'>'}
          </li>
        </ul>


  );
};
