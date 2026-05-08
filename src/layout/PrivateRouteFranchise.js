import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
const PrivateRouteFranchise = ({ children }) => {
  const { userData } = useSelector((state) => state?.user || {});

  if (!userData?.meta) {
    return null;
  }
  const isFranchise =
    userData.meta.referredAs === 'Franchise' ||
    userData.meta.referredAs === 'PowerFranchise';

  return isFranchise ? children : <Navigate to="/dashboard" />;
};

export default PrivateRouteFranchise;
