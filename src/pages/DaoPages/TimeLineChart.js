import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import PropTypes from "prop-types";
import moment from "moment"; // Install moment if not installed
import { formatCompactNumber } from "../../utils/constants";

const CustomTooltip = ({ active = false, payload = [], label = "" }) => {
  if (active && payload && payload.length) {
    const voteTime = moment(label);
    const voteType = payload[0].payload?.voteType || "N/A";
    return (
      <div className="bg-gradient-2 p-2 rounded-md text-white text-xs border border-[#ee0000] pointer-events-none">
        <p className="text-14 text-white">
          {voteTime.format("MMM Do hh:mm A")}
        </p>
        <p className="text-white text-14 mt-1">
          Vote Type: <strong>{voteType}</strong>
        </p>
        <p className="text-white text-14 mt-1">
          Vote Power: {formatCompactNumber(payload[0].payload?.votingPower)}
        </p>
        {/* <p className="text-white text-14 mt-1">Total: {payload[0].value}</p> */}
        <p className="text-white text-14 mt-1">⏱ {voteTime.fromNow()}</p>
      </div>
    );
  }
  return null;
};

CustomTooltip.propTypes = {
  active: PropTypes.bool,
  payload: PropTypes.array,
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
};

const TimeLineChart = ({ data }) => {
  // Sort by voteTime

  return (
    <div className="w-full bg-black px-2 py-6 rounded-lg border border-red-800 flex justify-evenly flex-col md:flex-row">
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid stroke="#333" strokeDasharray="3 3" />
          <XAxis
            dataKey="voteTime"
            stroke="#eee"
            tick={{ fill: "#eee", fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: "#eee" }}
            tickFormatter={(tick) => moment(tick).format("MMM Do hh:mm A")}
          />
          <YAxis
            stroke="#eee"
            tick={{ fill: "#eee", fontSize: 12 }}
            tickLine={false}
            axisLine={{ stroke: "#eee" }}
            tickFormatter={(tick) => {
              if (tick >= 1_000_000_000)
                return (tick / 1_000_000_000).toFixed(1) + "B";
              if (tick >= 1_000_000) return (tick / 1_000_000).toFixed(1) + "M";
              if (tick >= 1_000) return (tick / 1_000).toFixed(1) + "K";
              return tick;
            }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="votingPower"
            stroke="red"
            strokeWidth={2}
            dot={{ fill: "red", r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

TimeLineChart.propTypes = {
  data: PropTypes.array
};

export default TimeLineChart;
