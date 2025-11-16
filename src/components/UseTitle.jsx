import { useEffect } from 'react';

export const UseTitle = ({ title }) => {
  useEffect(() => {
    // This line updates the browser tab's title
    document.title = `${title} | LifeFlow`;
    
  }, [title]); 
  return null;
};