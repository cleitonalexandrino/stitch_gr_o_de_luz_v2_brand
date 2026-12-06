import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AdminLayout from './AdminLayout';
import CarouselTab from './tabs/CarouselTab';
import PitchesTab from './tabs/PitchesTab';
import BannersTab from './tabs/BannersTab';
import ProductsTab from './tabs/ProductsTab';
import FaqTab from './tabs/FaqTab';
import SettingsTab from './tabs/SettingsTab';
import TeamTab from './tabs/TeamTab';

export default function AdminPage() {
  const { isAuthenticated, isDona } = useAuth();
  const [activeTab, setActiveTab] = useState('carousel');

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'carousel' && <CarouselTab />}
      {activeTab === 'pitches' && <PitchesTab />}
      {activeTab === 'banners' && <BannersTab />}
      {activeTab === 'products' && <ProductsTab />}
      {activeTab === 'faq' && <FaqTab />}
      {activeTab === 'settings' && <SettingsTab />}
      {activeTab === 'team' && isDona && <TeamTab />}
    </AdminLayout>
  );
}

