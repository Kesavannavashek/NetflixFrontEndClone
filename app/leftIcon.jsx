import React from 'react';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos'; 
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'; 

export const CustomLeftArrow = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="absolute left-0 top-1/2 transform -translate-y-1/2 z-50 transition hover:scale-125 rounded-full text-white p-2 duration-300 focus:outline-none"
    >
      <ArrowBackIosIcon style={{ fontSize: '50px' }}/>
    </button>
  );
};

export const CustomRightArrow = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="absolute right-0 top-1/2 transform -translate-y-1/2 z-50  rounded-full text-white p-2 transition hover:scale-125 duration-300 focus:outline-none"
    >
      <ArrowForwardIosIcon style={{ fontSize: '50px'}}/>
    </button>
  );
};
