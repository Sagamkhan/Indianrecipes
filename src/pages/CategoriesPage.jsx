import React from 'react';
import SEOHead from '../components/SEOHead';

const CATEGORIES = [
  'North Indian / Awadhi', 'South Indian', 'Mughlai & Royal', 
  'Gujarati & Kathiyawadi', 'Maharashtrian', 'Bengali & Sweets', 
  'Jain & Satvik', 'Street Food & Chaat'
];

export default function CategoriesPage({ onNavigate }) {
  return (
    <div className="space-y-6">
      <SEOHead
        title="Indian Culinary Regions & Categories — North, South, Mughlai & Street Food"
        description="Explore traditional Indian culinary regions, from Awadhi biryanis and South Indian dosas to Gujarati snacks and Bengali festive sweets."
        canonical="/#/categories"
        breadcrumbs={[
          { name: 'Home', item: '/' },
          { name: 'Categories', item: '/#/categories' }
        ]}
      />
      <div className="border-b border-brand-border dark:border-brand-darkBorder pb-4">
        <h1 className="text-2xl font-black text-brand-charcoal dark:text-white">
          Indian Culinary Regions & Categories
        </h1>
        <p className="text-xs text-brand-warmGray mt-0.5">
          Browse authentic dishes by state, culture, and dietary style.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {CATEGORIES.map((cat, idx) => (
          <div 
            key={idx}
            onClick={() => onNavigate && onNavigate('/recipes')}
            className="p-5 rounded-2xl bg-white dark:bg-brand-darkCard border border-brand-border dark:border-brand-darkBorder hover:border-zaayka-500 shadow-warm cursor-pointer transition text-center space-y-1"
          >
            <div className="w-10 h-10 rounded-full bg-brand-peach text-zaayka-600 flex items-center justify-center mx-auto mb-2 font-bold text-sm">
              {idx + 1}
            </div>
            <h3 className="text-xs sm:text-sm font-bold text-brand-charcoal dark:text-white">{cat}</h3>
            <p className="text-[10px] text-brand-warmGray">Explore curated dishes</p>
          </div>
        ))}
      </div>
    </div>
  );
}
