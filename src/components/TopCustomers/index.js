import { useEffect, useState } from "react";
import './index.css'
const TopCustomers=(props)=>{
const {startDate, endDate}=props 
const [topCustomers, setTopCustomers]=useState([])
useEffect(()=>{
    const fetchTopCustomers=async()=>{
        const start = startDate.toISOString().split("T")[0];
        const end = endDate.toISOString().split("T")[0];
        const apiUrl=`https://backendlogic-csvx.onrender.com/analytics/top-customers?startDate=${start}&endDate=${end}`
        const response=await fetch(apiUrl)
        const data=await response.json()
        console.log(data)
        setTopCustomers(data)
    }
    fetchTopCustomers()
},[startDate, endDate])
 return(
    <ul>
        {topCustomers.map((customer)=>(
            <div key={customer.customerId}>
            <li key={customer.customerId} className="top-customer-list">
                <p className="top-customer-list-id">{customer.customerId}</p>
                <p className="top-customer-list-sold">$ {customer.totalSpent}</p>
            </li>
             <hr className="line-customer"/>
            </div>
        ))}
    </ul>
 )
}

export default TopCustomers;