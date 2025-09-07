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




ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
);


const CryptoCurrencyDashboard = () => {
    const [priceData, setPriceData] = useState([]);

    useEffect(()=>{
        const fetchPriceData = async() =>{
            try {
                const res = await axios.get(import.meta.env.VITE_BITCOIN_API);
                setPriceData(res.data.prices);
            } catch (error) {
                console.error("Error fetching crypto data:", error);
            }
        }
        fetchPriceData();
    },[]);

    const timeStamp = priceData.map((d) => d[0]);
    const prices = priceData.map((d) => d[1]);
    
    const data = {
        labels:timeStamp,
        datasets:[
            {
                label: 'Bitcoin Price (USD)',
                data: prices,
                borderColor: 'rgba(75,192,192,1)',
                backgroundColor: 'rgba(75,192,192,0.2)',
                fill: false,
                tension: 0.4,
            }
        ]
    }

    const options = {
        responsive: true,
        scales: {
        x: {
          type: "time",  // ✅ use time for timestamps
          time: {
            unit: "hour", // or "day", depending on API data
            tooltipFormat: "MMM d, HH:mm"
          },
          title: {
            display: true,
            text: "Timestamp"
          }
        },
        y: {
          title: {
            display: true,
            text: "Price (USD)" // ✅ label matches crypto prices
          }
        }
    }

    }
  return (
    <div className='w-[1490px]'>
        <h1 className='flex justify-center mb-10 text-7xl font-bold text-[rgba(75,192,192,1)]'>BitCoin Price Chart</h1>
        <h3 className='flex justify-center mb-20 text-2xl font-bold text-[rgba(75,192,192,1)]'>Price data for the last 7 days</h3>
      <Line  data={data} options={options} />
    </div>
  )
}

export default CryptoCurrencyDashboard