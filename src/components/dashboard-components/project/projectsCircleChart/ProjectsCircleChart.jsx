import React, { useContext } from 'react';
import { PieChart, Pie, Tooltip, Cell, Legend } from 'recharts';
import { Context } from '../../../../context/Context';

const ProjectsCircleChart = ({ projects }) => {
  const { projectTypeKeyMap, t } = useContext(Context);

  // Count projects by normalized projectType key
  const projectTypeCounts = {};
  projects.forEach(({ itemTypes }) => {
    // Normalize to the key, return null if not found
    const key = projectTypeKeyMap[itemTypes] || null;
    if (key) {
      projectTypeCounts[key] = (projectTypeCounts[key] || 0) + 1;
    }
  });

  // Prepare data for the PieChart with translated labels
  const chartData = Object.entries(projectTypeCounts).map(([key, count]) => ({
    itemTypes: t(`projectTypes.${key}`), // Use translation function here
    count,
  }));

  // If no valid data, return null
  if (chartData.length === 0) {
    return null;
  }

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

export default ProjectsCircleChart;
