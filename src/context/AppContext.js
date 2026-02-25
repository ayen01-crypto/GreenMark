// src/context/AppContext.js
import React, { createContext, useContext, useState } from 'react';
import { mockUser, mockPortfolio, mockRetired, mockTransactions } from '../utils/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(mockUser);
  const [portfolio, setPortfolio] = useState(mockPortfolio);
  const [retired, setRetired] = useState(mockRetired);
  const [transactions, setTransactions] = useState(mockTransactions);
  const [cart, setCart] = useState([]);
  const [notifications, setNotifications] = useState([
    { id: 'n1', title: 'Price Alert', body: 'Kibale Forest credits up 12%', read: false, time: '2h ago', type: 'alert' },
    { id: 'n2', title: 'Year-End Reminder', body: 'Retire credits for ESG reporting.', read: false, time: '1d ago', type: 'reminder' },
    { id: 'n3', title: 'Retirement Confirmed', body: '9 tonnes retired — certificate issued.', read: true, time: '3d ago', type: 'success' },
  ]);

  const buyCredits = (project, tonnes) => {
    const cost = tonnes * project.pricePerTonne;
    const newHolding = {
      id: `hold_${Date.now()}`,
      projectId: project.id,
      projectName: project.name,
      tonnes,
      purchasePrice: project.pricePerTonne,
      currentPrice: project.pricePerTonne,
      purchaseDate: new Date().toISOString().split('T')[0],
      status: 'held',
      tokenId: `GM-${project.registry}-${Math.floor(Math.random() * 999)}`,
    };
    setPortfolio(prev => [...prev, newHolding]);
    setTransactions(prev => [{
      id: `tx_${Date.now()}`,
      type: 'buy',
      projectName: project.name,
      tonnes,
      amount: cost,
      date: new Date().toISOString().split('T')[0],
      status: 'confirmed',
    }, ...prev]);
    setUser(prev => ({ ...prev, balance: prev.balance - cost, creditsHeld: prev.creditsHeld + tonnes }));
    return newHolding;
  };

  const retireCredits = (holdingId, reason, beneficiary) => {
    const holding = portfolio.find(h => h.id === holdingId);
    if (!holding) return null;
    const cert = {
      id: `ret_${Date.now()}`,
      projectId: holding.projectId,
      projectName: holding.projectName,
      tonnes: holding.tonnes,
      retiredDate: new Date().toISOString().split('T')[0],
      certificateId: `CERT-0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
      txHash: `0x${Math.random().toString(16).slice(2, 10)}...`,
      beneficiary: beneficiary || user.name,
      reason: reason || 'Carbon Offset',
      nftId: `NFT-${Date.now()}`,
    };
    setRetired(prev => [cert, ...prev]);
    setPortfolio(prev => prev.filter(h => h.id !== holdingId));
    setTransactions(prev => [{
      id: `tx_${Date.now()}`,
      type: 'retire',
      projectName: holding.projectName,
      tonnes: holding.tonnes,
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      status: 'confirmed',
    }, ...prev]);
    setUser(prev => ({
      ...prev,
      creditsHeld: prev.creditsHeld - holding.tonnes,
      creditsRetired: prev.creditsRetired + holding.tonnes,
      totalOffsetTonnes: prev.totalOffsetTonnes + holding.tonnes,
    }));
    return cert;
  };

  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider value={{
      user, portfolio, retired, transactions, notifications, cart,
      buyCredits, retireCredits, markNotificationsRead,
      unreadCount: notifications.filter(n => !n.read).length,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
