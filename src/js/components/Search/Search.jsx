import React, {  useRef, useState, useCallback } from 'react';


import debounce from 'lodash.debounce';
import { useDispatch } from 'react-redux';
import { setSearchType } from '../../../redux/slices/sort';
import styles from './index.module.scss'
export const Search = () => {

  const clearRef = useRef();
  const dispatch= useDispatch()
  const [searchValue, setSearchValue] = useState('');

  const updateSearch = useCallback(
    debounce((str) => {
      dispatch(setSearchType(str));
    }, 1000),
    []
  );

  function onChangeInput(str) {
    setSearchValue(str);
    updateSearch(str);
  }
  return (
    <div className={styles.root}>
      <input
        type="text"
        placeholder="Поиск пиццы..."
        value={searchValue}
        onChange={(e) => onChangeInput(e.target.value)}
        ref={clearRef}
      />
      <span
        onClick={() => {
          dispatch(setSearchType(''));
          setSearchValue('');
          clearRef.current.focus();
        }}
      >
        x
      </span>
    </div>
  );
};


