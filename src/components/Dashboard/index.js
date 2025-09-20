import { useEffect, useState } from "react";
import DateRangePicker from '../DateRangePicker'
import TopProducts from '../TopProducts'
import TopCustomers from '../TopCustomers'
import Revenue from '../Revenue'
import './index.css'

const apiStatusConstants = {
  initial: "INITIAL",
  inProgress: "IN_PROGRESS",
  success: "SUCCESS",
}
const Dashboard=()=>{ 
const [apiResponse, setApiResponse] = useState(apiStatusConstants.initial)
const [startDate, setStartDate]=useState(new Date("2023-01-01"))
const [endDate, setEndDate]=useState(new Date("2023-12-31"))
const [revenueData, setRevenueData]=useState({})
const [averageData, setAverageData]=useState({})
const [totalOrders, setTotalOrders]=useState({})
const formatDate = (date) => date.toISOString().split("T")[0];

useEffect(()=>{
  const responseData= async ()=>{
  setApiResponse(apiStatusConstants.inProgress)
  const start = formatDate(startDate);
  const end = formatDate(endDate);
  const apiUrl=`https://backendlogic-csvx.onrender.com/analytics/revenue?startDate=${start}&endDate=${end}`
  const apiUrl2=`https://backendlogic-csvx.onrender.com/analytics/average?startDate=${start}&endDate=${end}`
  const apiUrl3=`https://backendlogic-csvx.onrender.com/analytics/orders?startDate=${start}&endDate=${end}`
  const response=await fetch(apiUrl)
  const response2=await fetch(apiUrl2)
  const response3=await fetch(apiUrl3)
  if (response.ok && response2.ok && response3.ok){
  const data=await response.json()
  const data3=await response3.json()
  const data2=await response2.json()
  console.log(data3)
  setRevenueData(data)
  setAverageData(data2)
  setTotalOrders(data3)
  setApiResponse(apiStatusConstants.success)
  } 
  }
  responseData()
},[startDate,endDate]);

 const renderAllProducts=()=>{
   return (
     <>
     <div className="dataPicker">
     <DateRangePicker 
      startDate={startDate} 
      endDate={endDate} 
      setStartDate={setStartDate} 
      setEndDate={setEndDate}
     />
     </div>
  <div className="total-value-card">
     <div className="total-revenu-card">
       <h1 className="revenu-heading">Total Revenue</h1>
       <h2 className="total-revenu-heading">$ {revenueData.totalRevenue}</h2>
     </div>
     <div className="total-orders-card">
      <h1 className="total-orders-heading">Total Orders</h1>
      <h2 className="total-orders">{totalOrders.totalOrders}</h2>
     </div>
     <div className="total-average-card">
      <h1 className="avg-heading">Average Order Value</h1>
      <h2 className="total-average-heading">$ {averageData.avgOrderValue}</h2>
     </div>
  </div>
  <div className="top-product-card">
  <div className="top-product-container">
    <h1 className="top-10-product-heading">Top 5 Products</h1>
    <div className="top-product-label">
      <h1 className="top-product-id">ProductId</h1>
      <h2 className="top-product-sold">Total Sold</h2>
    </div>
    <TopProducts startDate={startDate} endDate={endDate}/>
  </div>
  </div>
   <div className="top-customer-card">
     <div className="top-customer-container">
      <h1 className="top-10-customer-heading">Top 5 Customers</h1>
      <div className="top-customer-label">
        <h1 className="top-customer-id">CustomerId</h1>
        <h2 className="top-customer-sold">Total Spent</h2>
      </div>
       <TopCustomers startDate={startDate} endDate={endDate}/>
     </div>
   </div>
    <div className="Revenue">
      <Revenue startDate={startDate} endDate={endDate}/>
    </div>
    </>
   )
 }
 const lodingView=()=>{
    return (
      <h1 className="loading-heading">Loading Please Wait ............</h1>
    )
  }
 const renderSalles=()=>{
  switch(apiResponse){
    case apiStatusConstants.inProgress:
        return lodingView()
      case apiStatusConstants.success:
        return renderAllProducts()
      default:
        return null
  }
 }
  return (
    <>
     <h1 className="sales-dashboard-heading">Sales Analytics Dashboard</h1>
     {renderSalles()}
    </>
  )
}

export default Dashboard