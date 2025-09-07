import axios from 'axios';
import React, { useEffect, useState } from 'react'

import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
} from 'chart.js';
import 'chartjs-adapter-date-fns';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
);

const WeatherDashboard = () => {
  const [latitude, setLatitude] = useState();
  const [longitude, setLongitude] = useState();
  const [timezone, setTimezone] = useState();
  const [elevation, setElevation] = useState();
  const [units, setUnits] = useState([]);
  const [hourly, setHourly] = useState([]);


  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const res = await axios.get(import.meta.env.VITE_WEATHER_API);
        setLatitude(res.data.latitude);
        setLongitude(res.data.longitude);
        setTimezone(res.data.timezone);
        setElevation(res.data.elevation);
        setUnits(res.data.hourly_units);
        setHourly(res.data.hourly);
      } catch (error) {
        console.error("Error fetching weather data:", error);
      }
    };
    fetchWeatherData();
  },[]);
  const chartData = {
    labels: hourly.time, // x-axis: time
    datasets: [
      {
        label: 'Temperature (°C)',
        data: hourly.temperature_2m, // y-axis: temperature
        fill: false,
        borderColor: '#FF0000',
        tension: 0.3
      }
    ]
  };

  const options = {
    responsive: true,
    scales: {
      x: {
        type: 'time',
        time: {
          unit: 'hour',
          tooltipFormat: 'MMM d, HH:mm'
        },
        title: {
          display: true,
          text: 'Time'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Temperature (°C)'
        }
      }
    }
  };
  return (
    <div className='w-[1400px] m-auto my-10'>
        <div className='grid grid-cols-2'>
      
      <Card className="w-[600px] mb-11">
        <CardHeader>
            <div className='grid grid-cols-3 gap-4 mb-4'>
            <div>
            <CardTitle>Latitude</CardTitle>
            <CardDescription>{latitude}</CardDescription>
            </div>
            <div>
            <CardTitle>Longitude</CardTitle>
            <CardDescription>{longitude}</CardDescription>
            </div>
            <div>
            <CardTitle>Timezone</CardTitle>
            <CardDescription>{timezone}</CardDescription>
            </div>
            <div>
            <CardTitle>Elevation</CardTitle>
            <CardDescription>{elevation}</CardDescription>
            </div>
            <div>
            <CardTitle>Units</CardTitle>
            <CardDescription>Temperature: {units.temperature_2m}</CardDescription>
            <CardDescription>Time: {units.time}</CardDescription>
            </div>
            </div>
        </CardHeader>
      </Card>
      <h1 className='flex justify-center m-3 mb-20 text-7xl font-bold text-red-600'>Weather Dashboard</h1>
      </div>
      <Line data={chartData} options={options} />
    </div>
  )
}

export default WeatherDashboard