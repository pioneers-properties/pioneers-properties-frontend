import React, { useContext } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { Context } from '../../../../context/Context';

const PropertiesBarChart = ({ properties }) => {
  const { propertyTypeKeyMap, t } = useContext(Context);

  // Count properties by normalized propertyType key
  const propertyTypeCounts = {};
  properties.forEach(({ itemType }) => {
    // Normalize to the key, return null if not found
    const key = propertyTypeKeyMap[itemType] || null;
    if (key) {
      propertyTypeCounts[key] = (propertyTypeCounts[key] || 0) + 1;
    }
  });

  // Prepare data for the BarChart with translated labels
  const chartData = Object.entries(propertyTypeCounts).map(([key, count]) => ({
    itemType: t(`propertyTypes.${key}`), // Use translation function here
    count,
  }));

  // If no valid data, return null
  if (chartData.length === 0) {
    return null;
  }

  return (
    <div>
      <BarChart width={300} height={300} data={chartData}>
        <CartesianGrid strokeDasharray="2 2" />
        <XAxis dataKey="itemType" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#32963d" />
      </BarChart>
    </div>
  );
};

export default PropertiesBarChart;
