import React, { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";

const AnalyticsDashboard = ({ userId }) => {
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/interview/analytics/${userId}`)
      .then(res => setAnalytics(res.data))
      .catch(err => console.error(err));
  }, [userId]);

  if (!analytics) return <p>Loading analytics...</p>;

  return (
    <div className="p-6 grid grid-cols-2 gap-6">
      {/* Summary */}
      <div className="bg-white shadow-lg rounded-2xl p-4 col-span-2">
        <h2 className="text-xl font-bold">Your Progress</h2>
        <p>Total Sessions: {analytics.totalSessions}</p>
        <p>Average Score: {analytics.avgScore.toFixed(2)}%</p>
      </div>

      {/* Progress Over Time */}
      <div className="bg-white shadow-lg rounded-2xl p-4">
        <h3 className="font-semibold mb-2">Scores Over Time</h3>
        <LineChart width={400} height={250} data={analytics.scoresOverTime.map((s,i)=>({ session:i+1, score:s }))}>
          <Line type="monotone" dataKey="score" stroke="#8884d8" />
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="session" />
          <YAxis />
          <Tooltip />
        </LineChart>
      </div>

      {/* Skill Breakdown */}
      <div className="bg-white shadow-lg rounded-2xl p-4">
        <h3 className="font-semibold mb-2">Skill Breakdown (Last Session)</h3>
        {analytics.sessions.length > 0 && (
          <RadarChart outerRadius={90} width={400} height={250} data={Object.entries(analytics.sessions[analytics.sessions.length-1].skills).map(([skill,val])=>({skill,value:val}))}>
            <PolarGrid />
            <PolarAngleAxis dataKey="skill" />
            <PolarRadiusAxis />
            <Radar name="Skills" dataKey="value" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
          </RadarChart>
        )}
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
