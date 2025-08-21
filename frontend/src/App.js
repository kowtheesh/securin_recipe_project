import React from 'react';
import RecipeTable from './components/RecipeTable';

export default function App(){
  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">Securin - Recipes</h1>
      <RecipeTable />
    </div>
  );
}
