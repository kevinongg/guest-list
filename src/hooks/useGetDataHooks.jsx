import { useState, useEffect } from "react";

const API = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/2507-Kevin/guests";

const useGetDataHooks = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [guests, setGuests] = useState([]);

  const getData = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API);
      const data = await response.json();
      setGuests(data.data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);
  return { isLoading, guests };
};

export default useGetDataHooks;
