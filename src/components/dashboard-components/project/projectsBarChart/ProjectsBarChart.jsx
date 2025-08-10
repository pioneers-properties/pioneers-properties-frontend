import React, { useContext } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import { Context } from '../../../../context/Context';

const ProjectsBarChart = ({ projects }) => {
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

  // Prepare data for the BarChart with translated labels
  const chartData = Object.entries(projectTypeCounts).map(([key, count]) => ({
    itemTypes: t(`projectTypes.${key}`), // Use translation function here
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

export default ProjectsBarChart;
