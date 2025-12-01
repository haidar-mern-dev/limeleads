import React from 'react';

export function Card({ title, value }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-lg font-semibold mb-2">{title}</h2>
      <p className="text-3xl font-bold text-green-600">{value}</p>
    </div>
  );
}