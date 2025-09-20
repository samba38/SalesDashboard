import { useEffect, useState } from "react";
import ReactECharts from 'echarts-for-react';
import './index.css'
const Revenue=(props)=>{
    const {startDate, endDate}=props
    const [revenue, setRevenue]=useState([])
    useEffect(()=>{
        const fetchRevenue=async()=>{
            const start = startDate.toISOString().split("T")[0];
            const end = endDate.toISOString().split("T")[0];
            const apiUrl=`https://backendlogic-csvx.onrender.com/analytics/region-revenue?startDate=${start}&endDate=${end}`
            const response=await fetch(apiUrl)
            const data=await response.json()
            console.log(data)
            const transferData=data.map(item=>({
                 name: item.region,
                value: item.revenue
            }))
            setRevenue(transferData)
        }
        fetchRevenue()
    },[startDate, endDate])
      const regions = revenue.map(item => item.name);
     const option = {
        backgroundColor: 'transparent',
        grid: {
            left: '3%',
            right: '10%',
            bottom: '3%',
            top: '15%', 
            margin:'10px',
            containLabel: true
        },
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            formatter: '{b}: ${c}'
        },
        xAxis: {
            type: 'value',
            axisLabel: { show: false },
            axisLine: { show: false },
            splitLine: { show: false }
        },
        yAxis: {
            type: 'category',
            data: regions,
            inverse: true,
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: {
                color: '#000',
                fontSize:25,
                fontWeight: 'bold'
            }
        },
        series: [{
            name: 'Revenue',
            type: 'bar',
            data: revenue, 
            itemStyle: {
                borderRadius: [0, 3, 3, 0],
                color: '#8A2BE2',
                
            },
            label: {
                show: true,
                position: 'right',
                formatter: (params) => `$${params.value.toLocaleString()}`,
                color: '#000',
                fontSize:18,
                fontWeight: 'bold'
            }
        }]
    };
 return (
    <>
    <div className="Revenue-container">
     <ReactECharts
        option={option}
        style={{ height: '300px', width: '100%' }}
      />
      </div>
    </>
 )
}

export default Revenue