import React from "react";
import Chart from "react-apexcharts";

export default function SalesChart() {

    const options = {

        chart: {
            toolbar: {
                show: false,
            },
        },

        stroke: {
            curve: "smooth",
            width: 4,
        },

        dataLabels: {
            enabled: false,
        },

        colors: ["#2563EB"],

        xaxis: {

            categories: [
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun",
            ],

        },

    };

    const series = [

        {
            name: "Revenue",
            data: [15000,22000,18000,25000,27000,32000,29000],
        },

    ];

    return (

        <div className="bg-white rounded-2xl shadow p-6">

            <h2 className="text-xl font-semibold mb-5">

                Weekly Revenue

            </h2>

            <Chart

                options={options}

                series={series}

                type="line"

                height={320}

            />

        </div>

    );

}