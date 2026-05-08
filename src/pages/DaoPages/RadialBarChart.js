import React from "react";
import ApexCharts from "react-apexcharts";

const RadialProgressChart = ({ forVote, forAgainst, forAbstain }) => {
  const series = [
    forVote == "Infinity" || forVote == "NaN" ? 0 : forVote,
    forAgainst == "Infinity" || forAgainst == "NaN" ? 0 : forAgainst,
    forAbstain == "Infinity" || forAbstain == "NaN" ? 0 : forAbstain
  ];

  const options = {
    chart: {
      type: "radialBar",
      height: 600
    },
    plotOptions: {
      radialBar: {
        startAngle: 0,
        endAngle: 360,
        hollow: {
          size: "20%"
        },
        track: {
          background: "#fff",
          strokeWidth: "100%",
          margin: 10,
          padding: 20
        },
        dataLabels: {
          name: {
            show: false
          },
          value: {
            fontSize: "16px",
            color: "#fff",
            show: true,
            offsetY: 5
          }
        }
      }
    },
    stroke: {
      lineCap: "round"
    },
    fill: {
      type: "gradient",
      gradient: {
        shade: "dark",
        shadeIntensity: 0.4,
        inverseColors: false,
        opacityFrom: 1,
        opacityTo: 1,
        stops: [0, 100]
      }
    },
    labels: ["For", "Against", "Abstain"], // Correct labels
    colors: ["#2CA878", "#AA0000", "#8876E3"] // For (green), Against (red), Abstain (purple)
  };

  return (
    <div
      id="chart"
      className="w-full bg-black p-4 rounded-lg border border-red-800 justify-evenly flex flex-col items-center xxl:flex-row "
    >
      <div className="w-[250px] h-[250px] md:w-[450px] md:h-[450px]">
        <ApexCharts
          options={options}
          series={series}
          type="radialBar"
          height="100%"
          width="100%"
        />
      </div>

      <div className="text-white space-y-2 text-sm flex flex-row xxl:flex-col gap-8">
        <div className="flex items-center gap-2">
          <div className="md:w-8 md:h-8 w-6 h-6 rounded-full bg-gradient-to-br from-[#2CA878] to-[#D1F2E3]" />
          <span>
            For :{" "}
            {forVote == "Infinity" || forVote == "NaN" || forVote == 0
              ? 0
              : Number(forVote).toFixed(2)}
            %
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="lg:w-8 lg:h-8 w-6 h-6 rounded-full bg-gradient-to-br from-[#AA0000] to-black" />
          <span>
            Against :{" "}
            {forAgainst == "Infinity" || forAgainst == "NaN" || forAgainst == 0
              ? 0
              : Number(forAgainst).toFixed(2)}
            %
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="lg:w-8 lg:h-8 w-6 h-6 rounded-full bg-gradient-to-br from-[#8876E3] to-[#B8A3F6]" />
          <span>
            Abstain :{" "}
            {forAbstain == "Infinity" || forAbstain == "NaN" || forAbstain == 0
              ? 0
              : Number(forAbstain).toFixed(2)}
            %
          </span>
        </div>
      </div>
    </div>
  );
};

export default RadialProgressChart;
