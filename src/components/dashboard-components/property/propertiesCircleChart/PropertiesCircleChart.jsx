import React, { useContext } from 'react';
import { PieChart, Pie, Tooltip, Cell, Legend } from 'recharts';
import { Context } from '../../../../context/Context';

const PropertiesCircleChart = ({ properties }) => {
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

  // Prepare data for the PieChart with translated labels
  const chartData = Object.entries(propertyTypeCounts).map(([key, count]) => ({
    itemType: t(`propertyTypes.${key}`), // Use translation function here
    count,
  }));

  // Define colors for the pie slices
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#FF6699'];

  return (
    <div>
      <PieChart width={300} height={300}>
        <Pie
          data={chartData}
          dataKey="count"
          nameKey="itemType"
          cx="50%"
          cy="50%"
          outerRadius={80}
          fill="#8884d8"
          label
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default PropertiesCircleChart;
