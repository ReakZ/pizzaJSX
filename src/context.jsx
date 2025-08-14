import { createContext, useState } from 'react';

export const SortContext = createContext({
  filterType: '',
  sortType: '',
  orderType: 'asc',
  page: 1,
});

export const SortProvider = ({ children }) => {
  const [filterType, setFilterType] = useState(0);
  const [sortType, setSortType] = useState('rating');
  const [orderType, setOrderType] = useState('asc');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  return (
    <SortContext.Provider
      value={{
        filterType,
        setFilterType,
        sortType,
        setSortType,
        orderType,
        setOrderType,
        page,
        setPage,
        search,
         setSearch
      }}
    >
      {children}
    </SortContext.Provider>
  );
};
